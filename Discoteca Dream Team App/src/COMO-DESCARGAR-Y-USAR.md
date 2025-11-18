# 📥 CÓMO DESCARGAR Y USAR ESTE PROYECTO

## Guía paso a paso para principiantes

---

## 🎯 OPCIÓN 1: USAR AHORA MISMO (Sin descargar nada)

### ✅ LA MÁS FÁCIL - Ya está funcionando aquí

1. **Mira el panel derecho** de tu pantalla en Figma Make
2. Verás la aplicación corriendo
3. **Haz login:**
   - Email: `cliente@test.com` (o cualquier email)
   - Contraseña: `123456` (o cualquier contraseña)
   - Selecciona: "Cliente" o "Empleado"
4. ¡Explora todas las funciones!

**🎉 La base de datos SQL (PostgreSQL) ya está conectada y guardando datos**

---

## 💻 OPCIÓN 2: DESCARGAR Y EJECUTAR EN TU COMPUTADORA

### PASO A: Instalar programas necesarios

Primero necesitas 3 programas (si no los tienes):

#### 1. Node.js
- **¿Qué es?** Motor para ejecutar JavaScript
- **Descargar:** https://nodejs.org/
- **Instalación:**
  1. Click en "Download" (versión LTS - Recomendada)
  2. Ejecuta el instalador
  3. Click "Next, Next, Next..." hasta terminar
  4. **Reinicia tu computadora**

#### 2. Git (Opcional pero recomendado)
- **¿Qué es?** Para descargar proyectos
- **Descargar:** https://git-scm.com/
- **Instalación:**
  1. Click en "Download"
  2. Ejecuta el instalador
  3. Acepta todas las opciones por defecto

#### 3. VS Code
- **¿Qué es?** Editor de código (como Word pero para programar)
- **Descargar:** https://code.visualstudio.com/
- **Instalación:**
  1. Click en "Download"
  2. Ejecuta el instalador
  3. Instalación normal

---

### PASO B: Descargar el proyecto

Tienes 2 opciones:

#### Opción 1: Descargar ZIP (Más fácil)
1. En la página del proyecto, busca el botón "Code" o "Descargar"
2. Click en "Download ZIP"
3. Descomprime el archivo en una carpeta (ejemplo: `Documentos/dream-team`)

#### Opción 2: Con Git (Si lo instalaste)
1. Abre la terminal o CMD
2. Navega a donde quieras el proyecto:
   ```bash
   cd Documentos
   ```
3. Clona el repositorio:
   ```bash
   git clone [URL-del-proyecto]
   ```

---

### PASO C: Abrir el proyecto en VS Code

1. **Abre VS Code**
2. Ve a: `Archivo → Abrir Carpeta` (o `File → Open Folder`)
3. Selecciona la carpeta del proyecto
4. Click en "Seleccionar carpeta"

Verás todos los archivos del proyecto en el panel izquierdo.

---

### PASO D: Instalar dependencias (librerías)

1. **Abre la terminal en VS Code:**
   - Ve a: `Terminal → Nueva Terminal`
   - O presiona: `Ctrl + Ñ` (Windows) / `Ctrl + ~` (Mac)

2. **Verás una terminal en la parte inferior**

3. **Escribe este comando y presiona Enter:**
   ```bash
   npm install
   ```

4. **Espera 2-5 minutos**
   - Verás muchos mensajes en pantalla (es normal)
   - Se está descargando todas las librerías necesarias
   - Sabrás que terminó cuando vuelva a aparecer el cursor

---

### PASO E: Ejecutar el proyecto

1. **En la misma terminal, escribe:**
   ```bash
   npm run dev
   ```

2. **Verás algo como esto:**
   ```
   VITE v5.x.x  ready in 500 ms

   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

3. **¡NO CIERRES LA TERMINAL!** Debe quedarse abierta

4. **Abre tu navegador** (Chrome, Firefox, Edge)

5. **Ve a:** `http://localhost:5173`

6. **¡Listo!** La aplicación está funcionando en tu computadora

---

### PASO F: Parar el proyecto

Cuando quieras cerrar el servidor:

1. Ve a la terminal en VS Code
2. Presiona: `Ctrl + C`
3. Confirma con `Y` si te pregunta

Para volver a iniciar:
```bash
npm run dev
```

---

## 📁 ESTRUCTURA DEL PROYECTO

```
dream-team/
│
├── App.tsx                          # Aplicación principal
├── components/                      # Componentes de React
│   ├── Login.tsx                   # Pantalla de login
│   ├── ClientDashboard.tsx         # Panel de clientes
│   ├── EmployeeDashboard.tsx       # Panel de empleados
│   ├── client/                     # Componentes de clientes
│   │   ├── GuestListRegistration.tsx
│   │   ├── PersonalData.tsx
│   │   ├── VIPReservation.tsx
│   │   └── AvailabilityCheck.tsx
│   └── employee/                   # Componentes de empleados
│       ├── RegisterSale.tsx
│       ├── GeneratePayments.tsx
│       ├── DashboardKPIs.tsx
│       ├── GenerateReports.tsx
│       ├── InventoryManagement.tsx
│       ├── EmployeePerformance.tsx
│       └── PriceConfiguration.tsx
│
├── supabase/functions/server/      # Backend (servidor)
│   └── index.tsx                   # API y rutas
│
├── utils/                          # Utilidades
│   └── api.ts                      # Funciones para base de datos
│
├── database-schema.sql             # 📊 Esquema de BD completo
├── init-database.sql               # 🚀 Script de inicialización
├── consultas-sql-ejemplos.sql      # 📝 Consultas de ejemplo
├── DIAGRAMA-BASE-DE-DATOS.md       # 📋 Diagrama ER
├── INSTRUCCIONES_COMPLETAS.md      # 📖 Guía completa
├── README.md                       # 📄 Guía rápida
└── COMO-DESCARGAR-Y-USAR.md        # 📥 Este archivo
```

---

## 🗄️ CONFIGURAR LA BASE DE DATOS

### Ya tienes Supabase conectado

Si estás en Figma Make, **la base de datos ya está configurada** ✅

### Si quieres ver/modificar la BD:

1. **Ve a:** https://supabase.com/dashboard
2. **Inicia sesión** con tu cuenta
3. **Selecciona tu proyecto**
4. **Table Editor** → Ver tablas y datos
5. **SQL Editor** → Ejecutar consultas

### Inicializar la BD con datos de ejemplo:

1. Abre el archivo: `init-database.sql`
2. Copia TODO el contenido
3. Ve a Supabase → SQL Editor
4. Pega el código
5. Click en "Run"
6. ¡Listo! Tablas y datos creados

---

## ✅ VERIFICAR QUE TODO FUNCIONA

### Checklist:

- [ ] Node.js instalado (verifica: `node --version` en terminal)
- [ ] Proyecto descargado y abierto en VS Code
- [ ] Terminal abierta en VS Code
- [ ] Dependencias instaladas (`npm install` completado)
- [ ] Servidor corriendo (`npm run dev` ejecutado)
- [ ] Navegador abierto en `http://localhost:5173`
- [ ] Puedes hacer login
- [ ] Base de datos conectada (Supabase)

---

## 🎓 USAR PARA TU PROYECTO DE BASES DE DATOS

### 1. Demostrar el proyecto

```bash
# Terminal 1: Iniciar el proyecto
cd dream-team
npm run dev

# Abrir navegador en: http://localhost:5173
```

### 2. Mostrar la base de datos

- Abre Supabase Dashboard
- Muestra las 7 tablas creadas
- Ejecuta algunas consultas SQL

### 3. Explicar las relaciones

- Abre `DIAGRAMA-BASE-DE-DATOS.md`
- Muestra el diagrama entidad-relación
- Explica las claves foráneas

### 4. Ejecutar consultas

- Abre `consultas-sql-ejemplos.sql`
- Copia consultas interesantes
- Ejecútalas en Supabase SQL Editor

---

## ❓ PROBLEMAS COMUNES Y SOLUCIONES

### ❌ "npm no se reconoce como comando"

**Causa:** Node.js no está instalado o no se reinició la computadora

**Solución:**
1. Instala Node.js desde https://nodejs.org/
2. **Reinicia tu computadora**
3. Abre nueva terminal
4. Intenta de nuevo

---

### ❌ "Error: Cannot find module..."

**Causa:** No se instalaron las dependencias

**Solución:**
```bash
npm install
```

---

### ❌ "Port 5173 is already in use"

**Causa:** Ya hay un servidor corriendo en ese puerto

**Solución 1:**
```bash
# Para el otro servidor
# Busca la terminal donde está corriendo
# Presiona Ctrl + C
```

**Solución 2:**
```bash
# Usa otro puerto
npm run dev -- --port 3000
# Luego abre: http://localhost:3000
```

---

### ❌ La página se ve rara o no carga estilos

**Causa:** Caché del navegador

**Solución:**
1. Presiona `Ctrl + Shift + R` (forzar recarga)
2. O borra el caché del navegador
3. Recarga la página

---

### ❌ "No se guardan los datos"

**Causa:** Base de datos no conectada

**Verificación:**
1. Abre consola del navegador (F12)
2. Ve a la pestaña "Console"
3. Busca errores relacionados con "fetch" o "API"

**Solución:**
- Verifica que tengas internet
- Verifica que Supabase esté activo
- Revisa las credenciales en `utils/supabase/info.tsx`

---

### ❌ "npm WARN..."

**No te preocupes:** Los mensajes WARN (advertencias) son normales y no afectan el funcionamiento

---

## 🆘 AYUDA ADICIONAL

### Comandos útiles:

```bash
# Ver versión de Node
node --version

# Ver versión de npm
npm --version

# Limpiar caché de npm
npm cache clean --force

# Reinstalar todo desde cero
rm -rf node_modules
npm install

# Ver información del proyecto
npm list
```

### Archivos de ayuda en el proyecto:

- `README.md` - Resumen rápido
- `INSTRUCCIONES_COMPLETAS.md` - Guía detallada
- `DIAGRAMA-BASE-DE-DATOS.md` - Estructura de BD
- `consultas-sql-ejemplos.sql` - Ejemplos de SQL

---

## 🎉 ¡ÉXITO!

Si llegaste hasta aquí y todo funciona:

✅ Tienes el proyecto corriendo
✅ La base de datos SQL está conectada
✅ Puedes usar la aplicación
✅ Estás listo para presentar tu proyecto

---

## 📞 RESUMEN SUPER RÁPIDO

### Para ver AHORA:
- Mira el panel derecho → Ya funciona

### Para descargar y usar:
1. Instala Node.js
2. Descarga el proyecto
3. Abre en VS Code
4. `npm install`
5. `npm run dev`
6. Abre `http://localhost:5173`

### Para la base de datos:
- Ya está conectada en Supabase (PostgreSQL)
- Ve a supabase.com → Table Editor

---

**¡Mucho éxito en tu proyecto de bases de datos!** 🚀

Si tienes dudas, revisa los archivos de documentación o los comentarios en el código.
