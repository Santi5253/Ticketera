-- ============================================
-- SCRIPT DE INICIALIZACIÓN - DREAM TEAM
-- Crea tablas y datos de ejemplo
-- ============================================

-- EJECUTAR ESTE SCRIPT EN SUPABASE:
-- 1. Ve a Supabase Dashboard
-- 2. SQL Editor
-- 3. Copia y pega este script
-- 4. Click en "Run"

-- ============================================
-- PASO 1: CREAR TABLAS
-- ============================================

-- Tabla: usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    rol VARCHAR(50) NOT NULL CHECK (rol IN ('cliente', 'empleado')),
    telefono VARCHAR(20),
    direccion TEXT,
    ciudad VARCHAR(100),
    fecha_nacimiento DATE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT true
);

-- Tabla: reservas
CREATE TABLE IF NOT EXISTS reservas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    mesa VARCHAR(100) NOT NULL,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    numero_personas INTEGER NOT NULL CHECK (numero_personas > 0),
    total DECIMAL(10, 2),
    notas TEXT,
    estado VARCHAR(50) DEFAULT 'confirmada' CHECK (estado IN ('confirmada', 'cancelada', 'completada')),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: lista_invitados
CREATE TABLE IF NOT EXISTS lista_invitados (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE SET NULL,
    evento VARCHAR(255) NOT NULL,
    fecha_evento DATE NOT NULL,
    numero_invitados INTEGER DEFAULT 1,
    nombre_contacto VARCHAR(255) NOT NULL,
    telefono_contacto VARCHAR(20) NOT NULL,
    estado VARCHAR(50) DEFAULT 'registrado' CHECK (estado IN ('registrado', 'confirmado', 'asistio', 'no_asistio')),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: ventas
CREATE TABLE IF NOT EXISTS ventas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mesa VARCHAR(100) NOT NULL,
    productos JSONB NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    iva DECIMAL(10, 2) NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    metodo_pago VARCHAR(50) CHECK (metodo_pago IN ('efectivo', 'tarjeta', 'transferencia', 'mixto')),
    estado VARCHAR(50) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'pagada', 'cancelada')),
    empleado_id UUID REFERENCES usuarios(id) ON DELETE SET NULL,
    fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: inventario
CREATE TABLE IF NOT EXISTS inventario (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    producto VARCHAR(255) NOT NULL UNIQUE,
    categoria VARCHAR(100) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    stock_minimo INTEGER NOT NULL DEFAULT 0,
    unidad VARCHAR(50) NOT NULL,
    precio_compra DECIMAL(10, 2),
    ultima_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: empleados
CREATE TABLE IF NOT EXISTS empleados (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    cargo VARCHAR(100) NOT NULL,
    ventas_totales DECIMAL(12, 2) DEFAULT 0,
    rating DECIMAL(3, 2) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    turnos_trabajados INTEGER DEFAULT 0,
    fecha_contratacion DATE DEFAULT CURRENT_DATE,
    salario DECIMAL(10, 2)
);

-- Tabla: precios
CREATE TABLE IF NOT EXISTS precios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    producto VARCHAR(255) NOT NULL UNIQUE,
    categoria VARCHAR(100) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- PASO 2: CREAR ÍNDICES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);
CREATE INDEX IF NOT EXISTS idx_usuarios_rol ON usuarios(rol);
CREATE INDEX IF NOT EXISTS idx_reservas_usuario ON reservas(usuario_id);
CREATE INDEX IF NOT EXISTS idx_reservas_fecha ON reservas(fecha);
CREATE INDEX IF NOT EXISTS idx_reservas_estado ON reservas(estado);
CREATE INDEX IF NOT EXISTS idx_lista_invitados_evento ON lista_invitados(evento);
CREATE INDEX IF NOT EXISTS idx_lista_invitados_fecha ON lista_invitados(fecha_evento);
CREATE INDEX IF NOT EXISTS idx_ventas_fecha ON ventas(fecha_venta);
CREATE INDEX IF NOT EXISTS idx_ventas_estado ON ventas(estado);
CREATE INDEX IF NOT EXISTS idx_ventas_empleado ON ventas(empleado_id);
CREATE INDEX IF NOT EXISTS idx_inventario_categoria ON inventario(categoria);
CREATE INDEX IF NOT EXISTS idx_empleados_usuario ON empleados(usuario_id);
CREATE INDEX IF NOT EXISTS idx_precios_categoria ON precios(categoria);

-- ============================================
-- PASO 3: INSERTAR DATOS DE EJEMPLO
-- ============================================

-- Usuarios de prueba
INSERT INTO usuarios (email, password, nombre, rol, telefono, ciudad) VALUES
('cliente@test.com', 'hashed_password', 'Juan Pérez', 'cliente', '+57 300 123 4567', 'Bogotá'),
('maria@test.com', 'hashed_password', 'María García', 'cliente', '+57 301 234 5678', 'Medellín'),
('carlos@test.com', 'hashed_password', 'Carlos Rodríguez', 'cliente', '+57 302 345 6789', 'Cali'),
('empleado@dreamteam.com', 'hashed_password', 'Ana Martínez', 'empleado', '+57 303 456 7890', 'Bogotá'),
('bartender@dreamteam.com', 'hashed_password', 'Luis Sánchez', 'empleado', '+57 304 567 8901', 'Bogotá'),
('mesera@dreamteam.com', 'hashed_password', 'Laura González', 'empleado', '+57 305 678 9012', 'Bogotá')
ON CONFLICT (email) DO NOTHING;

-- Empleados
INSERT INTO empleados (usuario_id, cargo, ventas_totales, rating, turnos_trabajados) VALUES
((SELECT id FROM usuarios WHERE email = 'empleado@dreamteam.com'), 'Gerente', 0, 4.9, 30),
((SELECT id FROM usuarios WHERE email = 'bartender@dreamteam.com'), 'Bartender', 12800000, 4.6, 20),
((SELECT id FROM usuarios WHERE email = 'mesera@dreamteam.com'), 'Mesera VIP', 18500000, 4.9, 24)
ON CONFLICT (usuario_id) DO NOTHING;

-- Reservas de ejemplo
INSERT INTO reservas (usuario_id, mesa, fecha, hora, numero_personas, total, estado) VALUES
((SELECT id FROM usuarios WHERE email = 'cliente@test.com'), 'Mesa VIP #3', CURRENT_DATE + INTERVAL '1 day', '23:00', 6, 800000, 'confirmada'),
((SELECT id FROM usuarios WHERE email = 'maria@test.com'), 'Mesa VIP #1', CURRENT_DATE + INTERVAL '2 days', '22:00', 4, 500000, 'confirmada'),
((SELECT id FROM usuarios WHERE email = 'carlos@test.com'), 'Mesa VIP #5', CURRENT_DATE + INTERVAL '3 days', '23:30', 8, 700000, 'confirmada');

-- Lista de invitados de ejemplo
INSERT INTO lista_invitados (usuario_id, evento, fecha_evento, numero_invitados, nombre_contacto, telefono_contacto, estado) VALUES
((SELECT id FROM usuarios WHERE email = 'cliente@test.com'), 'Noche de Reguetón', '2024-11-22', 2, 'Juan Pérez', '+57 300 123 4567', 'registrado'),
((SELECT id FROM usuarios WHERE email = 'maria@test.com'), 'Fiesta Electrónica', '2024-11-23', 3, 'María García', '+57 301 234 5678', 'registrado');

-- Inventario
INSERT INTO inventario (producto, categoria, stock, stock_minimo, unidad, precio_compra) VALUES
('Cerveza Nacional', 'Bebidas', 120, 50, 'unidades', 3000),
('Cerveza Importada', 'Bebidas', 45, 30, 'unidades', 5000),
('Whisky Premium', 'Licores', 8, 10, 'botellas', 200000),
('Vodka Premium', 'Licores', 15, 10, 'botellas', 150000),
('Ron Añejo', 'Licores', 12, 10, 'botellas', 180000),
('Tequila', 'Licores', 10, 8, 'botellas', 170000),
('Hielo', 'Insumos', 25, 40, 'kg', 1000),
('Limones', 'Insumos', 8, 15, 'kg', 3000),
('Coca Cola', 'Bebidas', 80, 50, 'unidades', 2000),
('Red Bull', 'Bebidas', 60, 40, 'unidades', 4000)
ON CONFLICT (producto) DO NOTHING;

-- Precios
INSERT INTO precios (producto, categoria, precio) VALUES
('Cerveza Nacional', 'Bebidas', 8000),
('Cerveza Importada', 'Bebidas', 12000),
('Whisky Premium', 'Licores', 350000),
('Vodka Premium', 'Licores', 280000),
('Ron Añejo', 'Licores', 320000),
('Tequila', 'Licores', 300000),
('Cóctel Casa', 'Cócteles', 25000),
('Mojito', 'Cócteles', 28000),
('Margarita', 'Cócteles', 30000),
('Shot', 'Shots', 10000),
('Cover Entrada', 'Servicios', 30000),
('Mesa VIP Básica', 'Servicios', 500000),
('Mesa VIP Premium', 'Servicios', 800000),
('Coca Cola', 'Bebidas', 5000),
('Red Bull', 'Bebidas', 8000)
ON CONFLICT (producto) DO NOTHING;

-- Ventas de ejemplo
INSERT INTO ventas (mesa, productos, subtotal, iva, total, metodo_pago, estado, empleado_id) VALUES
('Mesa VIP #3', 
 '[{"producto": "Whisky Premium", "cantidad": 1, "precio": 350000}, {"producto": "Cerveza Nacional", "cantidad": 6, "precio": 8000}]'::jsonb,
 398000, 75620, 473620, 'tarjeta', 'pagada',
 (SELECT id FROM usuarios WHERE email = 'bartender@dreamteam.com')),
 
('Barra', 
 '[{"producto": "Cerveza Nacional", "cantidad": 3, "precio": 8000}, {"producto": "Shot", "cantidad": 2, "precio": 10000}]'::jsonb,
 44000, 8360, 52360, 'efectivo', 'pagada',
 (SELECT id FROM usuarios WHERE email = 'mesera@dreamteam.com'));

-- ============================================
-- PASO 4: CREAR VISTAS
-- ============================================

CREATE OR REPLACE VIEW ventas_hoy AS
SELECT 
    v.*,
    u.nombre as empleado_nombre
FROM ventas v
LEFT JOIN usuarios u ON v.empleado_id = u.id
WHERE DATE(v.fecha_venta) = CURRENT_DATE;

CREATE OR REPLACE VIEW productos_stock_bajo AS
SELECT 
    *,
    (stock_minimo - stock) as deficit
FROM inventario
WHERE stock < stock_minimo
ORDER BY deficit DESC;

CREATE OR REPLACE VIEW reservas_activas AS
SELECT 
    r.*,
    u.nombre as cliente_nombre,
    u.telefono as cliente_telefono,
    u.email as cliente_email
FROM reservas r
JOIN usuarios u ON r.usuario_id = u.id
WHERE r.fecha >= CURRENT_DATE 
AND r.estado = 'confirmada'
ORDER BY r.fecha, r.hora;

-- ============================================
-- PASO 5: CREAR FUNCIONES Y TRIGGERS
-- ============================================

-- Función para actualizar fecha de modificación
CREATE OR REPLACE FUNCTION actualizar_fecha_modificacion()
RETURNS TRIGGER AS $$
BEGIN
    NEW.ultima_actualizacion = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para inventario
DROP TRIGGER IF EXISTS trigger_inventario_actualizado ON inventario;
CREATE TRIGGER trigger_inventario_actualizado
BEFORE UPDATE ON inventario
FOR EACH ROW
EXECUTE FUNCTION actualizar_fecha_modificacion();

-- Función para calcular total de venta
CREATE OR REPLACE FUNCTION calcular_total_venta()
RETURNS TRIGGER AS $$
BEGIN
    NEW.iva = NEW.subtotal * 0.19;
    NEW.total = NEW.subtotal + NEW.iva;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para ventas
DROP TRIGGER IF EXISTS trigger_calcular_total ON ventas;
CREATE TRIGGER trigger_calcular_total
BEFORE INSERT OR UPDATE ON ventas
FOR EACH ROW
EXECUTE FUNCTION calcular_total_venta();

-- ============================================
-- VERIFICACIÓN
-- ============================================

-- Ver todas las tablas creadas
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_type = 'BASE TABLE'
ORDER BY table_name;

-- Contar registros por tabla
SELECT 
    'usuarios' as tabla, COUNT(*) as registros FROM usuarios
UNION ALL
SELECT 'reservas', COUNT(*) FROM reservas
UNION ALL
SELECT 'lista_invitados', COUNT(*) FROM lista_invitados
UNION ALL
SELECT 'ventas', COUNT(*) FROM ventas
UNION ALL
SELECT 'inventario', COUNT(*) FROM inventario
UNION ALL
SELECT 'empleados', COUNT(*) FROM empleados
UNION ALL
SELECT 'precios', COUNT(*) FROM precios;

-- ============================================
-- ¡LISTO!
-- ============================================

-- La base de datos está lista para usar
-- Ahora puedes:
-- 1. Ver las tablas en "Table Editor"
-- 2. Ejecutar consultas en "SQL Editor"
-- 3. Usar la aplicación web

SELECT '✅ Base de datos inicializada correctamente' as estado;
