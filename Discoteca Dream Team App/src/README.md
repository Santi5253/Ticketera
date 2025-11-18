# 🎉 DREAM TEAM - Sistema de Gestión de Discoteca

Sistema web completo para gestionar una discoteca con **Base de Datos SQL (PostgreSQL)**.

---

## 🚀 ¿CÓMO ABRIR ESTE PROYECTO? (Para Principiantes)

### ✅ OPCIÓN 1: Ver AHORA MISMO (Más Fácil)

**La aplicación ya está funcionando en Figma Make:**

1. Mira el panel derecho de tu pantalla
2. Verás la aplicación corriendo
3. **Login de prueba:**
   - Email: `cliente@test.com` o `empleado@dreamteam.com`
   - Contraseña: cualquiera (ejemplo: `123456`)
4. Selecciona si eres "Cliente" o "Empleado"
5. ¡Explora todas las funciones!

**✨ LA BASE DE DATOS SQL YA ESTÁ CONECTADA ✨**

---

### ⚡ OPCIÓN 2: Ejecutar en Tu Computadora

#### **Paso 1: Instalar programas necesarios**

Descarga e instala estos 3 programas:

1. **Node.js** → https://nodejs.org/
   - Click en "Download" (versión LTS)
   - Instala con las opciones por defecto

2. **Git** → https://git-scm.com/
   - Click en "Download"
   - Instala con las opciones por defecto

3. **VS Code** → https://code.visualstudio.com/
   - Click en "Download"
   - Instala normalmente

#### **Paso 2: Preparar los archivos**

1. Crea una carpeta en tu computadora (ejemplo: `Documentos/dream-team`)
2. Copia TODOS los archivos de este proyecto a esa carpeta
3. Abre VS Code
4. En VS Code: `Archivo → Abrir Carpeta` → Selecciona tu carpeta

#### **Paso 3: Instalar dependencias**

1. En VS Code, abre la terminal: `Terminal → Nueva Terminal` (o `Ctrl + Ñ`)
2. Escribe este comando y presiona Enter:
   ```bash
   npm install
   ```
3. Espera 2-5 minutos mientras se descargan las librerías
4. Verás muchos mensajes en pantalla (es normal)

#### **Paso 4: Ejecutar el proyecto**

1. En la misma terminal, escribe:
   ```bash
   npm run dev
   ```
2. Verás un mensaje como: `Local: http://localhost:5173`
3. **IMPORTANTE:** Mantén esta terminal abierta
4. Abre tu navegador web (Chrome, Firefox, Edge)
5. Ve a: `http://localhost:5173`
6. ¡Listo! La aplicación debería estar funcionando

#### **Paso 5: Parar el proyecto**

- Para detener el servidor: Presiona `Ctrl + C` en la terminal

---

## 🗄️ BASE DE DATOS SQL

### ¿Qué base de datos usa?

**PostgreSQL** - Una base de datos SQL profesional y gratuita.

### ¿Dónde está la base de datos?

La base de datos está en **Supabase** (en la nube), ya está configurada y funcionando.

### Tablas creadas:

1. **usuarios** - Clientes y empleados
2. **reservas** - Reservas de mesas VIP
3. **lista_invitados** - Registro para eventos
4. **ventas** - Todas las ventas/consumos
5. **inventario** - Control de stock de productos
6. **empleados** - Información de empleados
7. **precios** - Configuración de precios

### Ver las tablas y datos:

1. Abre Supabase: https://supabase.com/dashboard
2. Inicia sesión
3. Selecciona tu proyecto
4. Click en "Table Editor" (Editor de Tablas)
5. Ahí puedes ver todos los datos guardados

### Ejecutar consultas SQL:

1. En Supabase, ve a "SQL Editor"
2. Escribe tus consultas, ejemplo:
   ```sql
   -- Ver todos los usuarios
   SELECT * FROM usuarios;
   
   -- Ver reservas de hoy
   SELECT * FROM reservas WHERE fecha = CURRENT_DATE;
   
   -- Ver ventas totales
   SELECT SUM(total) as total_ventas FROM ventas WHERE estado = 'pagada';
   ```
3. Click en "Run" para ejecutar

---

## 👥 FUNCIONES DEL SISTEMA

### Para CLIENTES:
- ✅ Registrarse en lista de invitados
- ✅ Actualizar datos personales
- ✅ Reservar mesa VIP
- ✅ Consultar disponibilidad de mesas

### Para EMPLEADOS:
- ✅ Registrar ventas/consumos
- ✅ Procesar pagos
- ✅ Ver dashboard con gráficos y KPIs
- ✅ Generar reportes
- ✅ Gestionar inventario
- ✅ Ver desempeño de empleados
- ✅ Configurar precios

---

## 💾 ARCHIVOS IMPORTANTES

### Frontend (Interfaz Visual):
- `App.tsx` - Aplicación principal
- `components/Login.tsx` - Pantalla de login
- `components/ClientDashboard.tsx` - Panel de clientes
- `components/EmployeeDashboard.tsx` - Panel de empleados

### Backend (Servidor y Base de Datos):
- `supabase/functions/server/index.tsx` - Servidor backend
- `utils/api.ts` - Funciones para conectar con la base de datos
- `database-schema.sql` - Script SQL con todas las tablas

### Documentación:
- `README.md` - Este archivo (guía rápida)
- `INSTRUCCIONES_COMPLETAS.md` - Guía detallada completa

---

## 🎓 PARA TU PROYECTO DE BASES DE DATOS

### Lo que puedes demostrar:

✅ **Base de datos SQL funcionando** (PostgreSQL)
✅ **7 tablas relacionadas** con claves primarias y foráneas
✅ **Operaciones CRUD completas:**
   - CREATE: Crear usuarios, reservas, ventas
   - READ: Consultar datos, generar reportes
   - UPDATE: Actualizar inventario, precios, datos
   - DELETE: Cancelar reservas (disponible en código)

✅ **Consultas SQL:**
```sql
-- Ejemplo 1: Crear reserva
INSERT INTO reservas (usuario_id, mesa, fecha, hora, numero_personas) 
VALUES ('...', 'Mesa VIP #3', '2024-11-25', '22:00', 6);

-- Ejemplo 2: Ver ventas del día
SELECT * FROM ventas WHERE DATE(fecha_venta) = CURRENT_DATE;

-- Ejemplo 3: Productos con stock bajo
SELECT * FROM inventario WHERE stock < stock_minimo;

-- Ejemplo 4: Total de ventas por empleado
SELECT e.cargo, SUM(v.total) as total_ventas
FROM ventas v
JOIN empleados e ON v.empleado_id = e.usuario_id
GROUP BY e.cargo;
```

✅ **Triggers y funciones** (ver `database-schema.sql`)
✅ **Vistas** para consultas frecuentes
✅ **Índices** para optimizar rendimiento

---

## 🛠️ TECNOLOGÍAS UTILIZADAS

### Frontend:
- **React** (JavaScript/TypeScript)
- **Tailwind CSS**
- **Recharts** (gráficos)

### Backend:
- **Supabase Edge Functions**
- **Hono** (framework web)

### Base de Datos:
- **PostgreSQL** (SQL)
- **Supabase** (hosting en la nube)

### Herramientas:
- **Node.js**
- **npm**
- **Git**
- **VS Code**

---

## ❓ PROBLEMAS COMUNES

### "npm no se reconoce como comando"
**Solución:** Instala Node.js desde https://nodejs.org/

### "Error al instalar dependencias"
**Solución:**
1. Elimina la carpeta `node_modules`
2. Ejecuta de nuevo: `npm install`

### "La página no carga en el navegador"
**Solución:**
1. Verifica que el servidor esté corriendo (debe decir "Local: http://localhost:5173")
2. Abre ese link en el navegador
3. Si no funciona, cierra la terminal (Ctrl+C) y ejecuta de nuevo `npm run dev`

### "No se guardan los datos"
**Solución:** Los datos se guardan automáticamente en PostgreSQL (Supabase). Si hay error, revisa la consola del navegador (F12).

---

## 📞 RESUMEN ULTRA RÁPIDO

1. **Ver ahora**: Panel derecho → Ya funciona
2. **Usar**: Login con cualquier email/contraseña
3. **Base de datos**: PostgreSQL en Supabase (ya conectada)
4. **Abrir en tu PC**: `npm install` → `npm run dev`
5. **Ver BD**: Supabase.com → Table Editor

---

## 📋 CHECKLIST PARA PRESENTAR

Antes de tu presentación, verifica:

- [ ] El proyecto corre (aquí o en tu PC)
- [ ] Puedes hacer login como cliente
- [ ] Puedes hacer login como empleado
- [ ] Puedes crear una reserva
- [ ] Puedes registrar una venta
- [ ] Los datos se guardan en PostgreSQL
- [ ] Puedes abrir Supabase y ver las tablas
- [ ] Puedes ejecutar consultas SQL

---

## 🎯 CONSEJOS PARA LA PRESENTACIÓN

1. Muestra la aplicación funcionando en vivo
2. Abre Supabase y muestra las tablas con datos
3. Ejecuta algunas consultas SQL en tiempo real
4. Explica las relaciones entre tablas
5. Menciona que usa PostgreSQL (SQL profesional)
6. Muestra el código del servidor (backend)
7. Explica el flujo: Frontend → Backend → PostgreSQL

---

## ✨ ¡ÉXITO EN TU PROYECTO!

Si tienes dudas, revisa el archivo `INSTRUCCIONES_COMPLETAS.md` que tiene más detalles.

**Importante:** Este proyecto usa una base de datos SQL real (PostgreSQL) funcionando en producción. Todos los datos se guardan y persisten correctamente.

---

**Desarrollado con:** React + TypeScript + PostgreSQL + Supabase
