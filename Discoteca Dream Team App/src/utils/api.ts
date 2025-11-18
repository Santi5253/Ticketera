// ============================================
// API CLIENT - Conexión con el backend y base de datos SQL
// ============================================

import { projectId, publicAnonKey } from './supabase/info';

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-ad512c79`;

// Helper para hacer requests
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${publicAnonKey}`,
    ...options.headers,
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Error en la petición');
    }

    return data;
  } catch (error) {
    console.error(`Error en ${endpoint}:`, error);
    throw error;
  }
}

// ============================================
// AUTENTICACIÓN
// ============================================

export async function signup(userData: {
  email: string;
  password: string;
  nombre: string;
  rol: 'cliente' | 'empleado';
  telefono?: string;
}) {
  return apiRequest('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}

export async function login(credentials: {
  email: string;
  password: string;
  rol: 'cliente' | 'empleado';
}) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

// ============================================
// FUNCIONES DE CLIENTES
// ============================================

export async function registrarListaInvitados(data: {
  usuario_id: string;
  evento: string;
  fecha_evento: string;
  numero_invitados: number;
  nombre_contacto: string;
  telefono_contacto: string;
}) {
  return apiRequest('/clientes/lista-invitados', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function actualizarDatosPersonales(id: string, data: {
  nombre: string;
  telefono?: string;
  direccion?: string;
  ciudad?: string;
  fecha_nacimiento?: string;
}) {
  return apiRequest(`/clientes/datos-personales/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function crearReserva(data: {
  usuario_id: string;
  mesa: string;
  fecha: string;
  hora: string;
  numero_personas: number;
  total?: number;
  notas?: string;
}) {
  return apiRequest('/clientes/reservas', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function consultarDisponibilidad(fecha: string) {
  return apiRequest(`/clientes/disponibilidad/${fecha}`, {
    method: 'GET',
  });
}

export async function obtenerMisReservas(usuario_id: string) {
  return apiRequest(`/clientes/mis-reservas/${usuario_id}`, {
    method: 'GET',
  });
}

// ============================================
// FUNCIONES DE EMPLEADOS
// ============================================

export async function registrarVenta(data: {
  mesa: string;
  productos: Array<{ producto: string; cantidad: number; precio: number }>;
  metodo_pago?: string;
  empleado_id?: string;
}) {
  return apiRequest('/empleados/ventas', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function obtenerVentasPendientes() {
  return apiRequest('/empleados/ventas-pendientes', {
    method: 'GET',
  });
}

export async function procesarPago(id: string, metodo_pago: string) {
  return apiRequest(`/empleados/pagar/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ metodo_pago }),
  });
}

export async function obtenerInventario() {
  return apiRequest('/empleados/inventario', {
    method: 'GET',
  });
}

export async function actualizarInventario(id: string, stock: number) {
  return apiRequest(`/empleados/inventario/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ stock }),
  });
}

export async function obtenerEmpleados() {
  return apiRequest('/empleados/lista', {
    method: 'GET',
  });
}

export async function obtenerPrecios() {
  return apiRequest('/empleados/precios', {
    method: 'GET',
  });
}

export async function actualizarPrecio(id: string, precio: number) {
  return apiRequest(`/empleados/precios/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ precio }),
  });
}

export async function obtenerKPIs() {
  return apiRequest('/empleados/kpis', {
    method: 'GET',
  });
}

// ============================================
// HEALTH CHECK
// ============================================

export async function healthCheck() {
  return apiRequest('/health', {
    method: 'GET',
  });
}
