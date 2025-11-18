-- ============================================
-- CONSULTAS SQL DE EJEMPLO - DREAM TEAM
-- Para demostrar en tu proyecto de bases de datos
-- ============================================

-- IMPORTANTE: Estas consultas las puedes ejecutar en:
-- Supabase Dashboard → SQL Editor

-- ============================================
-- 1. CONSULTAS BÁSICAS (SELECT)
-- ============================================

-- Ver todos los usuarios
SELECT * FROM usuarios;

-- Ver solo clientes
SELECT * FROM usuarios WHERE rol = 'cliente';

-- Ver solo empleados
SELECT * FROM usuarios WHERE rol = 'empleado';

-- Ver todas las reservas
SELECT * FROM reservas;

-- Ver todas las ventas
SELECT * FROM ventas;

-- Ver inventario completo
SELECT * FROM inventario;

-- ============================================
-- 2. CONSULTAS CON FILTROS (WHERE)
-- ============================================

-- Reservas de hoy
SELECT * FROM reservas 
WHERE fecha = CURRENT_DATE;

-- Reservas de una fecha específica
SELECT * FROM reservas 
WHERE fecha = '2024-11-23';

-- Ventas pagadas
SELECT * FROM ventas 
WHERE estado = 'pagada';

-- Productos con stock bajo
SELECT * FROM inventario 
WHERE stock < stock_minimo;

-- Usuarios registrados hoy
SELECT * FROM usuarios 
WHERE DATE(fecha_registro) = CURRENT_DATE;

-- ============================================
-- 3. CONSULTAS CON JOINS (Relacionar tablas)
-- ============================================

-- Reservas con información del cliente
SELECT 
    r.id,
    r.mesa,
    r.fecha,
    r.hora,
    r.numero_personas,
    u.nombre as cliente_nombre,
    u.email as cliente_email,
    u.telefono as cliente_telefono
FROM reservas r
JOIN usuarios u ON r.usuario_id = u.id
WHERE r.estado = 'confirmada'
ORDER BY r.fecha, r.hora;

-- Ventas con información del empleado
SELECT 
    v.id,
    v.mesa,
    v.total,
    v.metodo_pago,
    v.fecha_venta,
    u.nombre as empleado_nombre
FROM ventas v
LEFT JOIN usuarios u ON v.empleado_id = u.id
WHERE v.estado = 'pagada'
ORDER BY v.fecha_venta DESC;

-- Empleados con su información de usuario
SELECT 
    u.nombre,
    u.email,
    e.cargo,
    e.ventas_totales,
    e.rating,
    e.turnos_trabajados
FROM empleados e
JOIN usuarios u ON e.usuario_id = u.id
ORDER BY e.ventas_totales DESC;

-- ============================================
-- 4. CONSULTAS CON AGREGACIONES (COUNT, SUM, AVG)
-- ============================================

-- Contar total de usuarios
SELECT COUNT(*) as total_usuarios FROM usuarios;

-- Contar usuarios por rol
SELECT 
    rol,
    COUNT(*) as cantidad
FROM usuarios
GROUP BY rol;

-- Total de ventas del día
SELECT 
    COUNT(*) as numero_ventas,
    SUM(total) as total_vendido
FROM ventas
WHERE DATE(fecha_venta) = CURRENT_DATE
AND estado = 'pagada';

-- Promedio de personas por reserva
SELECT 
    AVG(numero_personas) as promedio_personas,
    MIN(numero_personas) as minimo,
    MAX(numero_personas) as maximo
FROM reservas;

-- Total de stock por categoría
SELECT 
    categoria,
    COUNT(*) as productos,
    SUM(stock) as stock_total
FROM inventario
GROUP BY categoria
ORDER BY stock_total DESC;

-- ============================================
-- 5. CONSULTAS AVANZADAS
-- ============================================

-- Top 5 productos más caros
SELECT 
    producto,
    categoria,
    precio
FROM precios
ORDER BY precio DESC
LIMIT 5;

-- Empleados con mejor rating
SELECT 
    u.nombre,
    e.cargo,
    e.rating,
    e.ventas_totales
FROM empleados e
JOIN usuarios u ON e.usuario_id = u.id
WHERE e.rating >= 4.5
ORDER BY e.rating DESC, e.ventas_totales DESC;

-- Mesas más reservadas
SELECT 
    mesa,
    COUNT(*) as veces_reservada
FROM reservas
WHERE estado = 'confirmada'
GROUP BY mesa
ORDER BY veces_reservada DESC;

-- Ventas por método de pago
SELECT 
    metodo_pago,
    COUNT(*) as num_transacciones,
    SUM(total) as total_vendido
FROM ventas
WHERE estado = 'pagada'
AND metodo_pago IS NOT NULL
GROUP BY metodo_pago
ORDER BY total_vendido DESC;

-- Eventos más populares
SELECT 
    evento,
    COUNT(*) as registros,
    SUM(numero_invitados) as total_invitados
FROM lista_invitados
GROUP BY evento
ORDER BY registros DESC;

-- ============================================
-- 6. CONSULTAS CON SUBCONSULTAS
-- ============================================

-- Usuarios con reservas activas
SELECT DISTINCT u.nombre, u.email
FROM usuarios u
WHERE u.id IN (
    SELECT usuario_id 
    FROM reservas 
    WHERE estado = 'confirmada' 
    AND fecha >= CURRENT_DATE
);

-- Productos más vendidos (usando JSONB)
SELECT 
    jsonb_array_elements(productos)->>'producto' as producto,
    SUM((jsonb_array_elements(productos)->>'cantidad')::integer) as cantidad_total
FROM ventas
WHERE estado = 'pagada'
GROUP BY producto
ORDER BY cantidad_total DESC
LIMIT 10;

-- Empleado con más ventas
SELECT 
    u.nombre,
    e.ventas_totales
FROM empleados e
JOIN usuarios u ON e.usuario_id = u.id
WHERE e.ventas_totales = (SELECT MAX(ventas_totales) FROM empleados);

-- ============================================
-- 7. INSERCIONES (INSERT)
-- ============================================

-- Insertar un nuevo usuario cliente
INSERT INTO usuarios (email, password, nombre, rol, telefono) VALUES
('nuevo_cliente@test.com', 'hashed_password', 'Carlos Nuevo', 'cliente', '+57 300 999 8888');

-- Insertar una nueva reserva
INSERT INTO reservas (usuario_id, mesa, fecha, hora, numero_personas, total, estado) VALUES
((SELECT id FROM usuarios WHERE email = 'nuevo_cliente@test.com'), 
 'Mesa VIP #1', '2024-12-01', '22:00', 4, 500000, 'confirmada');

-- Insertar un producto en inventario
INSERT INTO inventario (producto, categoria, stock, stock_minimo, unidad) VALUES
('Champagne Dom Pérignon', 'Licores Premium', 5, 3, 'botellas');

-- Insertar un precio
INSERT INTO precios (producto, categoria, precio) VALUES
('Champagne Dom Pérignon', 'Licores Premium', 800000);

-- ============================================
-- 8. ACTUALIZACIONES (UPDATE)
-- ============================================

-- Actualizar stock de inventario
UPDATE inventario 
SET stock = stock - 1 
WHERE producto = 'Cerveza Nacional';

-- Actualizar estado de una venta
UPDATE ventas 
SET estado = 'pagada', metodo_pago = 'tarjeta' 
WHERE id = 'tu-id-aqui';

-- Actualizar datos de usuario
UPDATE usuarios 
SET telefono = '+57 301 111 2222', ciudad = 'Medellín' 
WHERE email = 'cliente@test.com';

-- Actualizar precio de un producto
UPDATE precios 
SET precio = 9000 
WHERE producto = 'Cerveza Nacional';

-- ============================================
-- 9. ELIMINACIONES (DELETE)
-- ============================================

-- CUIDADO: Estas consultas eliminan datos

-- Cancelar una reserva (mejor usar UPDATE)
UPDATE reservas 
SET estado = 'cancelada' 
WHERE id = 'tu-id-aqui';

-- Eliminar una reserva antigua (ejemplo)
-- DELETE FROM reservas 
-- WHERE fecha < '2024-01-01' AND estado = 'cancelada';

-- ============================================
-- 10. VISTAS (VIEW)
-- ============================================

-- Crear vista de reservas activas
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

-- Usar la vista
SELECT * FROM reservas_activas;

-- Crear vista de productos con stock bajo
CREATE OR REPLACE VIEW productos_stock_bajo AS
SELECT 
    producto,
    categoria,
    stock,
    stock_minimo,
    (stock_minimo - stock) as deficit
FROM inventario
WHERE stock < stock_minimo
ORDER BY deficit DESC;

-- Usar la vista
SELECT * FROM productos_stock_bajo;

-- ============================================
-- 11. REPORTES ÚTILES
-- ============================================

-- Reporte de ventas diarias del mes actual
SELECT 
    DATE(fecha_venta) as fecha,
    COUNT(*) as num_ventas,
    SUM(total) as total_dia,
    AVG(total) as ticket_promedio
FROM ventas
WHERE EXTRACT(MONTH FROM fecha_venta) = EXTRACT(MONTH FROM CURRENT_DATE)
AND estado = 'pagada'
GROUP BY DATE(fecha_venta)
ORDER BY fecha DESC;

-- Reporte de ocupación de mesas por día
SELECT 
    fecha,
    COUNT(*) as reservas_del_dia,
    SUM(numero_personas) as total_personas
FROM reservas
WHERE estado = 'confirmada'
GROUP BY fecha
ORDER BY fecha DESC;

-- Reporte de inventario crítico
SELECT 
    categoria,
    COUNT(*) as productos_criticos,
    SUM(stock_minimo - stock) as unidades_faltantes
FROM inventario
WHERE stock < stock_minimo
GROUP BY categoria;

-- Reporte de desempeño de empleados
SELECT 
    u.nombre,
    e.cargo,
    e.ventas_totales,
    e.rating,
    e.turnos_trabajados,
    ROUND(e.ventas_totales / NULLIF(e.turnos_trabajados, 0), 2) as venta_por_turno
FROM empleados e
JOIN usuarios u ON e.usuario_id = u.id
ORDER BY e.ventas_totales DESC;

-- ============================================
-- 12. CONSULTAS PARA ANÁLISIS
-- ============================================

-- Análisis de clientes más frecuentes
SELECT 
    u.nombre,
    u.email,
    COUNT(r.id) as num_reservas,
    SUM(r.total) as total_gastado
FROM usuarios u
JOIN reservas r ON u.id = r.usuario_id
WHERE u.rol = 'cliente'
GROUP BY u.id, u.nombre, u.email
ORDER BY num_reservas DESC;

-- Análisis de horas pico de reservas
SELECT 
    EXTRACT(HOUR FROM hora) as hora,
    COUNT(*) as cantidad_reservas
FROM reservas
WHERE estado = 'confirmada'
GROUP BY hora
ORDER BY cantidad_reservas DESC;

-- Análisis de ingresos por categoría de producto
SELECT 
    categoria,
    SUM(precio) as ingresos_potenciales
FROM precios
GROUP BY categoria
ORDER BY ingresos_potenciales DESC;

-- ============================================
-- FIN DE EJEMPLOS
-- ============================================

-- NOTAS:
-- 1. Reemplaza 'tu-id-aqui' con IDs reales de tu base de datos
-- 2. Ajusta las fechas según tus necesidades
-- 3. Estas consultas son seguras para ejecutar en modo de lectura
-- 4. Ten cuidado con DELETE y UPDATE en datos reales

-- Para ver la estructura de una tabla:
-- \d nombre_tabla  (en psql)
-- O en Supabase: Table Editor → Click en la tabla

-- Para ver todas las tablas:
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
