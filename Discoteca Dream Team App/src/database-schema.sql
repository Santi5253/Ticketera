-- ============================================
-- DREAM TEAM DISCOTECA - ESQUEMA DE BASE DE DATOS
-- PostgreSQL / SQL
-- ============================================

-- IMPORTANTE: Ejecuta este script en tu base de datos PostgreSQL
-- para crear todas las tablas necesarias

-- ============================================
-- TABLA: usuarios
-- Descripción: Almacena información de clientes y empleados
-- ============================================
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

-- Índices para mejorar rendimiento
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_rol ON usuarios(rol);

-- Datos de ejemplo
INSERT INTO usuarios (email, password, nombre, rol, telefono) VALUES
('cliente@test.com', 'hashed_password', 'Juan Pérez', 'cliente', '+57 300 123 4567'),
('empleado@dreamteam.com', 'hashed_password', 'María González', 'empleado', '+57 301 234 5678');

-- ============================================
-- TABLA: reservas
-- Descripción: Almacena las reservas de mesas VIP
-- ============================================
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

-- Índices
CREATE INDEX idx_reservas_usuario ON reservas(usuario_id);
CREATE INDEX idx_reservas_fecha ON reservas(fecha);
CREATE INDEX idx_reservas_estado ON reservas(estado);

-- Datos de ejemplo
INSERT INTO reservas (usuario_id, mesa, fecha, hora, numero_personas, total, estado) VALUES
((SELECT id FROM usuarios WHERE email = 'cliente@test.com' LIMIT 1), 'Mesa VIP #3', '2024-11-23', '23:00', 6, 800000, 'confirmada');

-- ============================================
-- TABLA: lista_invitados
-- Descripción: Registro de clientes en listas de eventos
-- ============================================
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

-- Índices
CREATE INDEX idx_lista_invitados_evento ON lista_invitados(evento);
CREATE INDEX idx_lista_invitados_fecha ON lista_invitados(fecha_evento);

-- ============================================
-- TABLA: ventas
-- Descripción: Registro de todas las ventas/consumos
-- ============================================
CREATE TABLE IF NOT EXISTS ventas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mesa VARCHAR(100) NOT NULL,
    productos JSONB NOT NULL, -- Array de productos vendidos
    subtotal DECIMAL(10, 2) NOT NULL,
    iva DECIMAL(10, 2) NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    metodo_pago VARCHAR(50) CHECK (metodo_pago IN ('efectivo', 'tarjeta', 'transferencia', 'mixto')),
    estado VARCHAR(50) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'pagada', 'cancelada')),
    empleado_id UUID REFERENCES usuarios(id) ON DELETE SET NULL,
    fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices
CREATE INDEX idx_ventas_fecha ON ventas(fecha_venta);
CREATE INDEX idx_ventas_estado ON ventas(estado);
CREATE INDEX idx_ventas_empleado ON ventas(empleado_id);

-- Datos de ejemplo
INSERT INTO ventas (mesa, productos, subtotal, iva, total, metodo_pago, estado) VALUES
('Mesa VIP #3', 
 '[{"producto": "Whisky Premium", "cantidad": 1, "precio": 350000}, {"producto": "Cerveza Nacional", "cantidad": 6, "precio": 8000}]'::jsonb,
 398000, 75620, 473620, 'tarjeta', 'pagada');

-- ============================================
-- TABLA: inventario
-- Descripción: Control de stock de productos
-- ============================================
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

-- Índices
CREATE INDEX idx_inventario_categoria ON inventario(categoria);

-- Datos de ejemplo
INSERT INTO inventario (producto, categoria, stock, stock_minimo, unidad, precio_compra) VALUES
('Cerveza Nacional', 'Bebidas', 120, 50, 'unidades', 3000),
('Cerveza Importada', 'Bebidas', 45, 30, 'unidades', 5000),
('Whisky Premium', 'Licores', 8, 10, 'botellas', 200000),
('Vodka Premium', 'Licores', 15, 10, 'botellas', 150000),
('Ron Añejo', 'Licores', 12, 10, 'botellas', 180000),
('Hielo', 'Insumos', 25, 40, 'kg', 1000),
('Limones', 'Insumos', 8, 15, 'kg', 3000);

-- ============================================
-- TABLA: empleados
-- Descripción: Información y métricas de empleados
-- ============================================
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

-- Índices
CREATE INDEX idx_empleados_usuario ON empleados(usuario_id);

-- Datos de ejemplo
INSERT INTO empleados (usuario_id, cargo, ventas_totales, rating, turnos_trabajados) VALUES
((SELECT id FROM usuarios WHERE email = 'empleado@dreamteam.com' LIMIT 1), 'Mesera VIP', 18500000, 4.9, 24);

-- ============================================
-- TABLA: precios
-- Descripción: Configuración de precios de productos
-- ============================================
CREATE TABLE IF NOT EXISTS precios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    producto VARCHAR(255) NOT NULL UNIQUE,
    categoria VARCHAR(100) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices
CREATE INDEX idx_precios_categoria ON precios(categoria);

-- Datos de ejemplo
INSERT INTO precios (producto, categoria, precio) VALUES
('Cerveza Nacional', 'Bebidas', 8000),
('Cerveza Importada', 'Bebidas', 12000),
('Whisky Premium', 'Licores', 350000),
('Vodka Premium', 'Licores', 280000),
('Ron Añejo', 'Licores', 320000),
('Tequila', 'Licores', 300000),
('Cóctel Casa', 'Cócteles', 25000),
('Shot', 'Shots', 10000),
('Cover Entrada', 'Servicios', 30000),
('Mesa VIP Básica', 'Servicios', 500000);

-- ============================================
-- VISTAS ÚTILES
-- ============================================

-- Vista: Ventas del día actual
CREATE OR REPLACE VIEW ventas_hoy AS
SELECT 
    v.*,
    u.nombre as empleado_nombre
FROM ventas v
LEFT JOIN usuarios u ON v.empleado_id = u.id
WHERE DATE(v.fecha_venta) = CURRENT_DATE;

-- Vista: Productos con stock bajo
CREATE OR REPLACE VIEW productos_stock_bajo AS
SELECT *
FROM inventario
WHERE stock < stock_minimo
ORDER BY (stock_minimo - stock) DESC;

-- Vista: Reservas activas
CREATE OR REPLACE VIEW reservas_activas AS
SELECT 
    r.*,
    u.nombre as cliente_nombre,
    u.telefono as cliente_telefono
FROM reservas r
JOIN usuarios u ON r.usuario_id = u.id
WHERE r.fecha >= CURRENT_DATE 
AND r.estado = 'confirmada'
ORDER BY r.fecha, r.hora;

-- ============================================
-- FUNCIONES Y TRIGGERS
-- ============================================

-- Función: Actualizar fecha de modificación
CREATE OR REPLACE FUNCTION actualizar_fecha_modificacion()
RETURNS TRIGGER AS $$
BEGIN
    NEW.ultima_actualizacion = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger: Actualizar inventario cuando cambia
CREATE TRIGGER trigger_inventario_actualizado
BEFORE UPDATE ON inventario
FOR EACH ROW
EXECUTE FUNCTION actualizar_fecha_modificacion();

-- Función: Calcular total de venta
CREATE OR REPLACE FUNCTION calcular_total_venta()
RETURNS TRIGGER AS $$
BEGIN
    NEW.iva = NEW.subtotal * 0.19;
    NEW.total = NEW.subtotal + NEW.iva;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger: Calcular total antes de insertar venta
CREATE TRIGGER trigger_calcular_total
BEFORE INSERT OR UPDATE ON ventas
FOR EACH ROW
EXECUTE FUNCTION calcular_total_venta();

-- ============================================
-- CONSULTAS ÚTILES PARA REPORTES
-- ============================================

-- Consulta: Ventas totales del mes
-- SELECT 
--     DATE(fecha_venta) as fecha,
--     COUNT(*) as num_ventas,
--     SUM(total) as total_vendido
-- FROM ventas
-- WHERE EXTRACT(MONTH FROM fecha_venta) = EXTRACT(MONTH FROM CURRENT_DATE)
-- GROUP BY DATE(fecha_venta)
-- ORDER BY fecha;

-- Consulta: Top 5 productos más vendidos
-- SELECT 
--     jsonb_array_elements(productos)->>'producto' as producto,
--     SUM((jsonb_array_elements(productos)->>'cantidad')::integer) as cantidad_vendida
-- FROM ventas
-- WHERE estado = 'pagada'
-- GROUP BY producto
-- ORDER BY cantidad_vendida DESC
-- LIMIT 5;

-- Consulta: Empleados con mejor desempeño
-- SELECT 
--     u.nombre,
--     e.cargo,
--     e.ventas_totales,
--     e.rating,
--     e.turnos_trabajados
-- FROM empleados e
-- JOIN usuarios u ON e.usuario_id = u.id
-- ORDER BY e.ventas_totales DESC;

-- ============================================
-- PERMISOS Y SEGURIDAD
-- ============================================

-- Estos permisos se configuran en Supabase automáticamente
-- pero aquí está la referencia de lo que deberían ser:

-- Row Level Security (RLS) - Usuarios solo ven su propia información
-- ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY usuarios_ver_propios ON usuarios FOR SELECT USING (auth.uid() = id);

-- Empleados pueden ver todas las ventas
-- CREATE POLICY empleados_ver_ventas ON ventas FOR SELECT 
-- USING (EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid() AND rol = 'empleado'));

-- ============================================
-- FIN DEL SCRIPT
-- ============================================

-- Para verificar que todo se creó correctamente:
SELECT 
    table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
