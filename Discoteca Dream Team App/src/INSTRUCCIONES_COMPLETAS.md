# 🎉 GUÍA COMPLETA - PROYECTO DREAM TEAM DISCOTECA
## Para principiantes - Paso a paso

---

## 📚 ¿QUÉ ES ESTE PROYECTO?

Este es un sistema web para gestionar una discoteca llamada "Dream Team". Tiene:
- **Base de datos SQL (PostgreSQL)**: Donde se guardan todos los datos
- **Frontend (React)**: La interfaz visual que ves
- **Backend (Supabase)**: El servidor que conecta la interfaz con la base de datos

---

## 🎯 PASO 1: ENTENDER QUÉ TIENES

Tienes estos archivos importantes:

### 📁 Archivos de Base de Datos:
- `database-schema.sql` - Script SQL con todas las tablas
- `supabase/functions/server/index.tsx` - Servidor backend

### 📁 Archivos de la Aplicación:
- `App.tsx` - Aplicación principal
- `components/Login.tsx` - Pantalla de login
- `components/ClientDashboard.tsx` - Panel de clientes
- `components/EmployeeDashboard.tsx` - Panel de empleados
- Y otros componentes...

---

## 🚀 PASO 2: CÓMO ABRIR Y VER EL PROYECTO

### OPCIÓN A: Ver AHORA MISMO (más fácil)

**Ya está funcionando aquí en Figma Make:**
1. Mira el panel derecho de tu pantalla → Verás la aplicación corriendo
2. Usa cualquier email (ejemplo: `cliente@test.com`)
3. Usa cualquier contraseña (ejemplo: `123456`)
4. Selecciona si eres "Cliente" o "Empleado"
5. ¡Explora todas las funciones!

**La base de datos YA ESTÁ CONECTADA y funcionando** ✅

---

## 🗄️ PASO 3: ENTENDER LA BASE DE DATOS SQL

### Tablas creadas en PostgreSQL:

1. **usuarios** - Guarda clientes y empleados
   - id, email, password, nombre, rol, teléfono, etc.

2. **reservas** - Reservas de mesas VIP
   - id, usuario_id, mesa, fecha, hora, personas, total, etc.

3. **lista_invitados** - Registro para eventos
   - id, usuario_id, evento, fecha, numero_invitados, etc.

4. **ventas** - Registro de todas las ventas
   - id, mesa, productos, total, metodo_pago, etc.

5. **inventario** - Control de stock
   - id, producto, categoria, stock, stock_minimo, etc.

6. **empleados** - Desempeño del personal
   - id, usuario_id, ventas_totales, rating, turnos, etc.

7. **precios** - Configuración de precios
   - id, producto, categoria, precio, etc.

---

## 💻 PASO 4: CÓMO DESCARGAR Y EJECUTAR EN TU COMPUTADORA

### Requisitos previos:
Necesitas instalar estos programas (si no los tienes):

1. **Node.js** (motor de JavaScript)
   - Descarga: https://nodejs.org/
   - Descarga la versión LTS (recomendada)
   - Instala dando click en "Next, Next, Next..."

2. **Git** (para descargar código)
   - Descarga: https://git-scm.com/
   - Instala con opciones por defecto

3. **VS Code** (editor de código)
   - Descarga: https://code.visualstudio.com/
   - Instala normalmente

### Pasos para ejecutar:

#### PASO 4.1: Crear carpeta del proyecto

1. Abre una carpeta en tu computadora (ejemplo: `Documentos`)
2. Crea una carpeta nueva llamada `dream-team-discoteca`
3. Copia TODOS los archivos de este proyecto a esa carpeta

#### PASO 4.2: Abrir en VS Code

1. Abre VS Code
2. Ve a: `Archivo → Abrir Carpeta`
3. Selecciona la carpeta `dream-team-discoteca`

#### PASO 4.3: Instalar dependencias

1. En VS Code, abre la terminal: `Terminal → Nueva Terminal`
2. Escribe este comando y presiona Enter:
   ```bash
   npm install
   ```
3. Espera 2-5 minutos mientras se descargan las librerías

#### PASO 4.4: Ejecutar el proyecto

1. En la misma terminal, escribe:
   ```bash
   npm run dev
   ```
2. Verás un mensaje como: `Local: http://localhost:5173`
3. Abre tu navegador (Chrome, Firefox, etc.)
4. Ve a: `http://localhost:5173`
5. ¡Ya deberías ver la aplicación funcionando!

---

## 🔐 PASO 5: CÓMO USAR EL SISTEMA

### Para CLIENTES:

1. **Login:**
   - Selecciona la pestaña "Cliente"
   - Email: `cliente@test.com`
   - Contraseña: cualquiera (ejemplo: `123456`)

2. **Funciones disponibles:**
   - ✅ Registrarse en lista de invitados
   - ✅ Actualizar datos personales
   - ✅ Reservar mesa VIP
   - ✅ Consultar disponibilidad

### Para EMPLEADOS:

1. **Login:**
   - Selecciona la pestaña "Empleado"
   - Email: `empleado@dreamteam.com`
   - Contraseña: cualquiera

2. **Funciones disponibles:**
   - ✅ Registrar ventas
   - ✅ Generar pagos
   - ✅ Ver dashboard con gráficos
   - ✅ Generar reportes
   - ✅ Gestionar inventario
   - ✅ Ver desempeño de empleados
   - ✅ Configurar precios

---

## 🗃️ PASO 6: VER LA BASE DE DATOS

### Ver los datos en Supabase (recomendado):

1. Ve a: https://supabase.com/dashboard
2. Inicia sesión con tu cuenta
3. Selecciona tu proyecto
4. Ve a "Table Editor" (Editor de Tablas)
5. Ahí puedes ver todas las tablas y datos guardados

### Ver con SQL directo:

1. En Supabase, ve a "SQL Editor"
2. Puedes escribir consultas SQL, ejemplo:
   ```sql
   SELECT * FROM usuarios;
   SELECT * FROM reservas;
   SELECT * FROM ventas;
   ```
3. Click en "Run" para ejecutar

---

## 📊 PASO 7: TECNOLOGÍAS UTILIZADAS

✅ **Frontend:**
- React (JavaScript/TypeScript)
- Tailwind CSS
- Recharts (gráficos)

✅ **Backend:**
- Supabase Edge Functions
- Hono (framework web)

✅ **Base de Datos:**
- PostgreSQL (SQL)
- Supabase (hosting)

✅ **Herramientas:**
- Node.js
- npm (gestor de paquetes)
- Git (control de versiones)
- VS Code (editor)

---

## 🆘 SOLUCIÓN DE PROBLEMAS

### Problema: "npm no se reconoce como comando"
**Solución:** No instalaste Node.js. Ve al PASO 4 y descarga Node.js

### Problema: "Error al instalar dependencias"
**Solución:** 
1. Elimina la carpeta `node_modules`
2. Ejecuta de nuevo: `npm install`

### Problema: "La página no carga"
**Solución:**
1. Verifica que el servidor esté corriendo (debe decir "Local: http://localhost:5173")
2. Abre ese link en el navegador
3. Si no funciona, cierra la terminal (Ctrl+C) y ejecuta de nuevo `npm run dev`

### Problema: "No se guardan los datos"
**Solución:** Verifica que estés conectado a Supabase. Los datos se guardan automáticamente en la base de datos PostgreSQL.

---

## 📝 PARA TU PROYECTO DE BASES DE DATOS

### Lo que puedes mostrar:

1. **Diagrama de Base de Datos:**
   - 7 tablas creadas
   - Relaciones entre tablas (usuarios → reservas, usuarios → lista_invitados, etc.)
   - Claves primarias y foráneas

2. **Consultas SQL que hace el sistema:**
   ```sql
   -- Crear usuario
   INSERT INTO usuarios (email, nombre, rol) VALUES (...);
   
   -- Crear reserva
   INSERT INTO reservas (usuario_id, mesa, fecha, hora) VALUES (...);
   
   -- Consultar ventas
   SELECT * FROM ventas WHERE fecha = CURRENT_DATE;
   
   -- Actualizar inventario
   UPDATE inventario SET stock = stock - 1 WHERE id = ...;
   ```

3. **Funcionalidades CRUD:**
   - CREATE: Crear usuarios, reservas, ventas
   - READ: Consultar disponibilidad, ver reportes
   - UPDATE: Actualizar datos personales, inventario, precios
   - DELETE: (disponible en el código para cancelar reservas)

---

## ✅ CHECKLIST FINAL

Antes de presentar, verifica:

- [ ] El proyecto corre en tu computadora
- [ ] Puedes hacer login como cliente y empleado
- [ ] Puedes crear una reserva
- [ ] Puedes registrar una venta
- [ ] Los datos se guardan en la base de datos
- [ ] Puedes hacer consultas SQL en Supabase
- [ ] Entiendes las tablas y sus relaciones

---

## 📞 RESUMEN ULTRA RÁPIDO

1. **Ver ahora:** Mira el panel derecho → La app ya funciona
2. **Usar:** Login con cualquier email/contraseña
3. **Base de datos:** PostgreSQL en Supabase (ya conectada)
4. **Descargar:** Copia archivos → `npm install` → `npm run dev`
5. **Presentar:** Muestra la app + explica las tablas SQL + muestra consultas

---

## 🎓 CONSEJOS PARA LA PRESENTACIÓN

1. **Demuestra la app funcionando en vivo**
2. **Abre Supabase y muestra las tablas**
3. **Ejecuta algunas consultas SQL**
4. **Explica las relaciones entre tablas**
5. **Menciona las tecnologías: React, PostgreSQL, Supabase**

---

¡ÉXITO EN TU PROYECTO! 🚀
