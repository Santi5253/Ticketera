# 📊 DIAGRAMA DE BASE DE DATOS - DREAM TEAM DISCOTECA

## Esquema Entidad-Relación (ER)

---

## 📋 TABLAS Y ESTRUCTURA

### 1. **usuarios** (Tabla Principal)
```
┌─────────────────────────────────────┐
│           USUARIOS                  │
├─────────────────────────────────────┤
│ 🔑 id (UUID, PK)                    │
│    email (VARCHAR, UNIQUE)          │
│    password (VARCHAR)               │
│    nombre (VARCHAR)                 │
│    rol (VARCHAR) ← 'cliente' o      │
│                     'empleado'      │
│    telefono (VARCHAR)               │
│    direccion (TEXT)                 │
│    ciudad (VARCHAR)                 │
│    fecha_nacimiento (DATE)          │
│    fecha_registro (TIMESTAMP)       │
│    activo (BOOLEAN)                 │
└─────────────────────────────────────┘
```

**Índices:**
- `idx_usuarios_email` en `email`
- `idx_usuarios_rol` en `rol`

---

### 2. **reservas**
```
┌─────────────────────────────────────┐
│           RESERVAS                  │
├─────────────────────────────────────┤
│ 🔑 id (UUID, PK)                    │
│ 🔗 usuario_id (UUID, FK)            │ ──┐
│    mesa (VARCHAR)                   │   │
│    fecha (DATE)                     │   │
│    hora (TIME)                      │   │
│    numero_personas (INTEGER)        │   │
│    total (DECIMAL)                  │   │
│    notas (TEXT)                     │   │
│    estado (VARCHAR)                 │   │
│    fecha_creacion (TIMESTAMP)       │   │
└─────────────────────────────────────┘   │
                                          │
        ┌─────────────────────────────────┘
        │ RELACIÓN: Una usuario tiene
        ↓          muchas reservas (1:N)
┌─────────────────────────────────────┐
│           USUARIOS                  │
│ 🔑 id                               │
└─────────────────────────────────────┘
```

**Índices:**
- `idx_reservas_usuario` en `usuario_id`
- `idx_reservas_fecha` en `fecha`
- `idx_reservas_estado` en `estado`

---

### 3. **lista_invitados**
```
┌─────────────────────────────────────┐
│       LISTA_INVITADOS               │
├─────────────────────────────────────┤
│ 🔑 id (UUID, PK)                    │
│ 🔗 usuario_id (UUID, FK)            │ ──┐
│    evento (VARCHAR)                 │   │
│    fecha_evento (DATE)              │   │
│    numero_invitados (INTEGER)       │   │
│    nombre_contacto (VARCHAR)        │   │
│    telefono_contacto (VARCHAR)      │   │
│    estado (VARCHAR)                 │   │
│    fecha_registro (TIMESTAMP)       │   │
└─────────────────────────────────────┘   │
                                          │
        ┌─────────────────────────────────┘
        │ RELACIÓN: Un usuario puede
        ↓          registrarse en múltiples
                   eventos (1:N)
┌─────────────────────────────────────┐
│           USUARIOS                  │
│ 🔑 id                               │
└─────────────────────────────────────┘
```

**Índices:**
- `idx_lista_invitados_evento` en `evento`
- `idx_lista_invitados_fecha` en `fecha_evento`

---

### 4. **ventas**
```
┌─────────────────────────────────────┐
│           VENTAS                    │
├─────────────────────────────────────┤
│ 🔑 id (UUID, PK)                    │
│    mesa (VARCHAR)                   │
│    productos (JSONB)                │ ← Array de productos
│    subtotal (DECIMAL)               │
│    iva (DECIMAL)                    │
│    total (DECIMAL)                  │
│    metodo_pago (VARCHAR)            │
│    estado (VARCHAR)                 │
│ 🔗 empleado_id (UUID, FK)           │ ──┐
│    fecha_venta (TIMESTAMP)          │   │
└─────────────────────────────────────┘   │
                                          │
        ┌─────────────────────────────────┘
        │ RELACIÓN: Un empleado puede
        ↓          registrar muchas ventas (1:N)
┌─────────────────────────────────────┐
│           USUARIOS                  │
│ 🔑 id                               │
│    rol = 'empleado'                 │
└─────────────────────────────────────┘
```

**Índices:**
- `idx_ventas_fecha` en `fecha_venta`
- `idx_ventas_estado` en `estado`
- `idx_ventas_empleado` en `empleado_id`

---

### 5. **inventario**
```
┌─────────────────────────────────────┐
│         INVENTARIO                  │
├─────────────────────────────────────┤
│ 🔑 id (UUID, PK)                    │
│    producto (VARCHAR, UNIQUE)       │
│    categoria (VARCHAR)              │
│    stock (INTEGER)                  │
│    stock_minimo (INTEGER)           │
│    unidad (VARCHAR)                 │
│    precio_compra (DECIMAL)          │
│    ultima_actualizacion (TIMESTAMP) │
└─────────────────────────────────────┘
```

**Índices:**
- `idx_inventario_categoria` en `categoria`

**Trigger:**
- `trigger_inventario_actualizado`: Actualiza automáticamente `ultima_actualizacion`

---

### 6. **empleados**
```
┌─────────────────────────────────────┐
│          EMPLEADOS                  │
├─────────────────────────────────────┤
│ 🔑 id (UUID, PK)                    │
│ 🔗 usuario_id (UUID, FK, UNIQUE)    │ ──┐
│    cargo (VARCHAR)                  │   │
│    ventas_totales (DECIMAL)         │   │
│    rating (DECIMAL)                 │   │
│    turnos_trabajados (INTEGER)      │   │
│    fecha_contratacion (DATE)        │   │
│    salario (DECIMAL)                │   │
└─────────────────────────────────────┘   │
                                          │
        ┌─────────────────────────────────┘
        │ RELACIÓN: Un usuario puede ser
        ↓          un empleado (1:1)
┌─────────────────────────────────────┐
│           USUARIOS                  │
│ 🔑 id                               │
│    rol = 'empleado'                 │
└─────────────────────────────────────┘
```

**Índices:**
- `idx_empleados_usuario` en `usuario_id`

---

### 7. **precios**
```
┌─────────────────────────────────────┐
│           PRECIOS                   │
├─────────────────────────────────────┤
│ 🔑 id (UUID, PK)                    │
│    producto (VARCHAR, UNIQUE)       │
│    categoria (VARCHAR)              │
│    precio (DECIMAL)                 │
│    fecha_actualizacion (TIMESTAMP)  │
└─────────────────────────────────────┘
```

**Índices:**
- `idx_precios_categoria` en `categoria`

---

## 🔗 RELACIONES ENTRE TABLAS

```
┌─────────────┐
│  USUARIOS   │
│   (Padre)   │
└──────┬──────┘
       │
       ├──────────────────┐
       │                  │
       │ 1:N              │ 1:N
       ↓                  ↓
┌─────────────┐    ┌──────────────────┐
│  RESERVAS   │    │ LISTA_INVITADOS  │
│   (Hijo)    │    │     (Hijo)       │
└─────────────┘    └──────────────────┘

┌─────────────┐
│  USUARIOS   │
│ (empleado)  │
└──────┬──────┘
       │
       ├──────────────────┐
       │                  │
       │ 1:1              │ 1:N
       ↓                  ↓
┌─────────────┐    ┌─────────────┐
│  EMPLEADOS  │    │   VENTAS    │
│   (Hijo)    │    │   (Hijo)    │
└─────────────┘    └─────────────┘

┌─────────────┐    ┌─────────────┐
│ INVENTARIO  │    │   PRECIOS   │
│(Independ.)  │    │(Independ.)  │
└─────────────┘    └─────────────┘
```

---

## 📌 TIPOS DE RELACIONES

### 1:N (Uno a Muchos)
- **usuarios → reservas**: Un usuario puede tener muchas reservas
- **usuarios → lista_invitados**: Un usuario puede registrarse en muchos eventos
- **usuarios → ventas**: Un empleado puede registrar muchas ventas

### 1:1 (Uno a Uno)
- **usuarios → empleados**: Un usuario empleado tiene un registro en empleados

---

## 🔑 CLAVES

### Claves Primarias (PK)
Todas las tablas usan `id (UUID)` como clave primaria

### Claves Foráneas (FK)
- `reservas.usuario_id` → `usuarios.id`
- `lista_invitados.usuario_id` → `usuarios.id`
- `ventas.empleado_id` → `usuarios.id`
- `empleados.usuario_id` → `usuarios.id`

### Claves Únicas
- `usuarios.email`
- `inventario.producto`
- `precios.producto`
- `empleados.usuario_id`

---

## 📊 VISTAS CREADAS

### 1. **ventas_hoy**
```sql
CREATE VIEW ventas_hoy AS
SELECT v.*, u.nombre as empleado_nombre
FROM ventas v
LEFT JOIN usuarios u ON v.empleado_id = u.id
WHERE DATE(v.fecha_venta) = CURRENT_DATE;
```

### 2. **productos_stock_bajo**
```sql
CREATE VIEW productos_stock_bajo AS
SELECT *
FROM inventario
WHERE stock < stock_minimo
ORDER BY (stock_minimo - stock) DESC;
```

### 3. **reservas_activas**
```sql
CREATE VIEW reservas_activas AS
SELECT r.*, u.nombre as cliente_nombre, u.telefono as cliente_telefono
FROM reservas r
JOIN usuarios u ON r.usuario_id = u.id
WHERE r.fecha >= CURRENT_DATE AND r.estado = 'confirmada'
ORDER BY r.fecha, r.hora;
```

---

## ⚡ TRIGGERS Y FUNCIONES

### 1. Trigger: Actualizar inventario
```sql
CREATE TRIGGER trigger_inventario_actualizado
BEFORE UPDATE ON inventario
FOR EACH ROW
EXECUTE FUNCTION actualizar_fecha_modificacion();
```

### 2. Trigger: Calcular total de venta
```sql
CREATE TRIGGER trigger_calcular_total
BEFORE INSERT OR UPDATE ON ventas
FOR EACH ROW
EXECUTE FUNCTION calcular_total_venta();
```
- Calcula automáticamente IVA (19%)
- Calcula el total (subtotal + IVA)

---

## 📈 EJEMPLO DE FLUJO DE DATOS

### Escenario: Cliente hace una reserva

1. **Usuario se registra**
   ```
   INSERT INTO usuarios → Crea cuenta de cliente
   ```

2. **Cliente hace reserva**
   ```
   INSERT INTO reservas → Vincula con usuario_id
   ```

3. **El día del evento, empleado registra consumo**
   ```
   INSERT INTO ventas → Vincula con empleado_id
   ```

4. **Se actualiza el inventario**
   ```
   UPDATE inventario → Resta stock de productos vendidos
   ```

5. **Se procesa el pago**
   ```
   UPDATE ventas → Cambia estado a 'pagada'
   ```

---

## 🎯 NORMALIZACIÓN

La base de datos está en **Tercera Forma Normal (3NF)**:

✅ **1FN**: Todos los atributos son atómicos
✅ **2FN**: No hay dependencias parciales
✅ **3FN**: No hay dependencias transitivas

### Ejemplo de normalización aplicada:

❌ **Antes (No normalizado)**:
```
VENTA: id, mesa, producto1, cantidad1, precio1, producto2, cantidad2, precio2...
```

✅ **Después (Normalizado)**:
```
VENTA: id, mesa, productos (JSONB), total
PRECIOS: producto, precio
INVENTARIO: producto, stock
```

---

## 💡 REGLAS DE NEGOCIO IMPLEMENTADAS

1. **Usuarios** tienen un rol (cliente o empleado)
2. **Reservas** pueden estar en 3 estados: confirmada, cancelada, completada
3. **Ventas** pueden ser: pendiente, pagada, cancelada
4. **Inventario** tiene un stock mínimo para alertas
5. **Empleados** deben ser usuarios con rol='empleado'
6. **Calificación** de empleados entre 0 y 5
7. **IVA** calculado automáticamente al 19%

---

## 🔍 CONSULTAS FRECUENTES

```sql
-- Reservas del día
SELECT * FROM reservas_activas WHERE fecha = CURRENT_DATE;

-- Productos con stock bajo
SELECT * FROM productos_stock_bajo;

-- Ventas de hoy
SELECT * FROM ventas_hoy;

-- Total ventas del mes
SELECT SUM(total) FROM ventas 
WHERE EXTRACT(MONTH FROM fecha_venta) = EXTRACT(MONTH FROM CURRENT_DATE);
```

---

## 📝 NOTAS TÉCNICAS

- **UUID**: Se usa en lugar de INTEGER para mayor seguridad
- **JSONB**: Para almacenar arrays de productos en ventas
- **Índices**: Mejoran el rendimiento en búsquedas frecuentes
- **Constraints**: CHECK constraints validan datos
- **ON DELETE**: Cascadas y SET NULL apropiados
- **Timestamps**: Auditoría de creación y modificación

---

Este diagrama muestra una base de datos SQL profesional y bien estructurada, lista para un proyecto de bases de datos completo.
