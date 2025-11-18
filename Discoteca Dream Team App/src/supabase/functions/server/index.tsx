import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Cliente de Supabase
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// ============================================
// RUTAS DE AUTENTICACIÓN
// ============================================

// Registro de usuario
app.post('/make-server-ad512c79/auth/signup', async (c) => {
  try {
    const { email, password, nombre, rol, telefono } = await c.req.json();

    // Crear usuario en Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirmar email
    });

    if (authError) {
      return c.json({ error: authError.message }, 400);
    }

    // Guardar información adicional en la tabla usuarios
    const { data, error } = await supabase
      .from('usuarios')
      .insert([
        {
          id: authData.user.id,
          email,
          password: 'hashed', // En producción, usar hash real
          nombre,
          rol,
          telefono: telefono || null,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Error al crear usuario en tabla:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, user: data });
  } catch (error) {
    console.error('Error en signup:', error);
    return c.json({ error: 'Error al registrar usuario' }, 500);
  }
});

// Login
app.post('/make-server-ad512c79/auth/login', async (c) => {
  try {
    const { email, password, rol } = await c.req.json();

    // Por ahora, autenticación simplificada para el demo
    // En producción, usar Supabase Auth real
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('email', email)
      .eq('rol', rol)
      .single();

    if (error || !data) {
      return c.json({ error: 'Credenciales inválidas' }, 401);
    }

    return c.json({ success: true, user: data });
  } catch (error) {
    console.error('Error en login:', error);
    return c.json({ error: 'Error al iniciar sesión' }, 500);
  }
});

// ============================================
// RUTAS DE CLIENTES
// ============================================

// Registrar en lista de invitados
app.post('/make-server-ad512c79/clientes/lista-invitados', async (c) => {
  try {
    const { usuario_id, evento, fecha_evento, numero_invitados, nombre_contacto, telefono_contacto } = await c.req.json();

    const { data, error } = await supabase
      .from('lista_invitados')
      .insert([
        {
          usuario_id,
          evento,
          fecha_evento,
          numero_invitados,
          nombre_contacto,
          telefono_contacto,
          estado: 'registrado',
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Error al registrar en lista:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en lista-invitados:', error);
    return c.json({ error: 'Error al registrar en lista de invitados' }, 500);
  }
});

// Actualizar datos personales
app.put('/make-server-ad512c79/clientes/datos-personales/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const { nombre, telefono, direccion, ciudad, fecha_nacimiento } = await c.req.json();

    const { data, error } = await supabase
      .from('usuarios')
      .update({
        nombre,
        telefono,
        direccion,
        ciudad,
        fecha_nacimiento,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error al actualizar datos:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en actualizar datos:', error);
    return c.json({ error: 'Error al actualizar datos personales' }, 500);
  }
});

// Crear reserva VIP
app.post('/make-server-ad512c79/clientes/reservas', async (c) => {
  try {
    const { usuario_id, mesa, fecha, hora, numero_personas, total, notas } = await c.req.json();

    const { data, error } = await supabase
      .from('reservas')
      .insert([
        {
          usuario_id,
          mesa,
          fecha,
          hora,
          numero_personas,
          total,
          notas,
          estado: 'confirmada',
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Error al crear reserva:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en reservas:', error);
    return c.json({ error: 'Error al crear reserva' }, 500);
  }
});

// Consultar disponibilidad
app.get('/make-server-ad512c79/clientes/disponibilidad/:fecha', async (c) => {
  try {
    const fecha = c.req.param('fecha');

    // Obtener reservas confirmadas para esa fecha
    const { data: reservas, error } = await supabase
      .from('reservas')
      .select('mesa')
      .eq('fecha', fecha)
      .eq('estado', 'confirmada');

    if (error) {
      console.error('Error al consultar disponibilidad:', error);
      return c.json({ error: error.message }, 400);
    }

    // Lista de todas las mesas
    const todasLasMesas = [
      'Mesa VIP #1',
      'Mesa VIP #2',
      'Mesa VIP #3',
      'Mesa VIP #4',
      'Mesa VIP #5',
    ];

    const mesasOcupadas = reservas?.map((r) => r.mesa) || [];
    const disponibilidad = todasLasMesas.map((mesa) => ({
      mesa,
      disponible: !mesasOcupadas.includes(mesa),
    }));

    return c.json({ success: true, disponibilidad });
  } catch (error) {
    console.error('Error en disponibilidad:', error);
    return c.json({ error: 'Error al consultar disponibilidad' }, 500);
  }
});

// Obtener reservas del usuario
app.get('/make-server-ad512c79/clientes/mis-reservas/:usuario_id', async (c) => {
  try {
    const usuario_id = c.req.param('usuario_id');

    const { data, error } = await supabase
      .from('reservas')
      .select('*')
      .eq('usuario_id', usuario_id)
      .eq('estado', 'confirmada')
      .gte('fecha', new Date().toISOString().split('T')[0])
      .order('fecha', { ascending: true });

    if (error) {
      console.error('Error al obtener reservas:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en mis-reservas:', error);
    return c.json({ error: 'Error al obtener reservas' }, 500);
  }
});

// ============================================
// RUTAS DE EMPLEADOS
// ============================================

// Registrar venta
app.post('/make-server-ad512c79/empleados/ventas', async (c) => {
  try {
    const { mesa, productos, metodo_pago, empleado_id } = await c.req.json();

    // Calcular subtotal
    const subtotal = productos.reduce((sum: number, item: any) => {
      return sum + item.precio * item.cantidad;
    }, 0);

    const { data, error } = await supabase
      .from('ventas')
      .insert([
        {
          mesa,
          productos,
          subtotal,
          metodo_pago,
          empleado_id,
          estado: 'pendiente',
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Error al registrar venta:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en registrar venta:', error);
    return c.json({ error: 'Error al registrar venta' }, 500);
  }
});

// Obtener ventas pendientes
app.get('/make-server-ad512c79/empleados/ventas-pendientes', async (c) => {
  try {
    const { data, error } = await supabase
      .from('ventas')
      .select('*')
      .eq('estado', 'pendiente')
      .order('fecha_venta', { ascending: false });

    if (error) {
      console.error('Error al obtener ventas pendientes:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en ventas-pendientes:', error);
    return c.json({ error: 'Error al obtener ventas pendientes' }, 500);
  }
});

// Procesar pago
app.put('/make-server-ad512c79/empleados/pagar/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const { metodo_pago } = await c.req.json();

    const { data, error } = await supabase
      .from('ventas')
      .update({
        metodo_pago,
        estado: 'pagada',
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error al procesar pago:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en pagar:', error);
    return c.json({ error: 'Error al procesar pago' }, 500);
  }
});

// Obtener inventario
app.get('/make-server-ad512c79/empleados/inventario', async (c) => {
  try {
    const { data, error } = await supabase
      .from('inventario')
      .select('*')
      .order('categoria', { ascending: true });

    if (error) {
      console.error('Error al obtener inventario:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en inventario:', error);
    return c.json({ error: 'Error al obtener inventario' }, 500);
  }
});

// Actualizar stock de inventario
app.put('/make-server-ad512c79/empleados/inventario/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const { stock } = await c.req.json();

    const { data, error } = await supabase
      .from('inventario')
      .update({ stock })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error al actualizar inventario:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en actualizar inventario:', error);
    return c.json({ error: 'Error al actualizar inventario' }, 500);
  }
});

// Obtener empleados
app.get('/make-server-ad512c79/empleados/lista', async (c) => {
  try {
    const { data, error } = await supabase
      .from('empleados')
      .select(`
        *,
        usuarios (
          nombre,
          email
        )
      `)
      .order('ventas_totales', { ascending: false });

    if (error) {
      console.error('Error al obtener empleados:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en lista empleados:', error);
    return c.json({ error: 'Error al obtener lista de empleados' }, 500);
  }
});

// Obtener precios
app.get('/make-server-ad512c79/empleados/precios', async (c) => {
  try {
    const { data, error } = await supabase
      .from('precios')
      .select('*')
      .order('categoria', { ascending: true });

    if (error) {
      console.error('Error al obtener precios:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en precios:', error);
    return c.json({ error: 'Error al obtener precios' }, 500);
  }
});

// Actualizar precio
app.put('/make-server-ad512c79/empleados/precios/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const { precio } = await c.req.json();

    const { data, error } = await supabase
      .from('precios')
      .update({ precio })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error al actualizar precio:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ success: true, data });
  } catch (error) {
    console.error('Error en actualizar precio:', error);
    return c.json({ error: 'Error al actualizar precio' }, 500);
  }
});

// Obtener estadísticas/KPIs
app.get('/make-server-ad512c79/empleados/kpis', async (c) => {
  try {
    const hoy = new Date().toISOString().split('T')[0];

    // Ventas de hoy
    const { data: ventasHoy, error: errorVentas } = await supabase
      .from('ventas')
      .select('total')
      .gte('fecha_venta', hoy)
      .eq('estado', 'pagada');

    // Total clientes
    const { count: totalClientes, error: errorClientes } = await supabase
      .from('usuarios')
      .select('*', { count: 'exact', head: true })
      .eq('rol', 'cliente');

    // Reservas activas
    const { count: reservasActivas, error: errorReservas } = await supabase
      .from('reservas')
      .select('*', { count: 'exact', head: true })
      .eq('fecha', hoy)
      .eq('estado', 'confirmada');

    const ventasTotalesHoy = ventasHoy?.reduce((sum, v) => sum + (v.total || 0), 0) || 0;

    return c.json({
      success: true,
      kpis: {
        ventasHoy: ventasTotalesHoy,
        totalClientes: totalClientes || 0,
        reservasActivas: reservasActivas || 0,
      },
    });
  } catch (error) {
    console.error('Error en KPIs:', error);
    return c.json({ error: 'Error al obtener KPIs' }, 500);
  }
});

// ============================================
// RUTA DE PRUEBA
// ============================================

app.get('/make-server-ad512c79/health', (c) => {
  return c.json({ 
    status: 'OK', 
    message: 'Dream Team API funcionando correctamente',
    timestamp: new Date().toISOString() 
  });
});

// Iniciar servidor
Deno.serve(app.fetch);
