CREATE DATABASE PruebaTecnicaTareas;
GO

USE PruebaTecnicaTareas;
GO

CREATE TABLE usuarios (
    id_usuario INT IDENTITY(1,1) PRIMARY KEY,
    nombre_usuario VARCHAR(50) NOT NULL UNIQUE,
    contrasena VARCHAR(100) NOT NULL,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('Administrador', 'Usuario Normal'))
);
GO


CREATE TABLE tareas (
    id_tarea INT IDENTITY(1,1) PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    estado VARCHAR(20) NOT NULL CHECK (estado IN ('Pendiente', 'Completada')),
    fecha_creacion DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    fecha_vencimiento DATE NOT NULL,
    id_usuario INT NOT NULL,
    CONSTRAINT fk_tareas_usuarios
        FOREIGN KEY (id_usuario)
        REFERENCES usuarios(id_usuario),
    CONSTRAINT chk_fecha_vencimiento
        CHECK (fecha_vencimiento >= fecha_creacion)
);
GO

INSERT INTO usuarios (nombre_usuario, contrasena, rol) VALUES
('admin', '123456', 'Administrador'),
('jorge', '123456', 'Usuario Normal'),
('maria', '123456', 'Usuario Normal');
GO

INSERT INTO tareas (titulo, estado, fecha_creacion, fecha_vencimiento, id_usuario) VALUES
('Crear estructura del proyecto', 'Pendiente', '2026-06-10', '2026-06-16', 2),
('Diseñar base de datos', 'Completada', '2026-06-10', '2026-06-12', 2),
('Validar formulario de usuarios', 'Pendiente', '2026-06-11', '2026-06-18', 3),
('Revisar tareas vencidas', 'Pendiente', '2026-06-01', '2026-06-05', 3),
('Preparar entrega final', 'Pendiente', '2026-06-12', '2026-06-20', 2);
GO

-- 1. Listado completo de tareas ordenadas por proximidad de vencimiento
SELECT
    t.id_tarea,
    t.titulo,
    t.estado,
    t.fecha_creacion,
    t.fecha_vencimiento,
    u.nombre_usuario,
    u.rol
FROM tareas t
INNER JOIN usuarios u ON t.id_usuario = u.id_usuario
ORDER BY t.fecha_vencimiento ASC;
GO

-- 2. Conteo de tareas pendientes y completadas agrupadas por usuario
SELECT
    u.nombre_usuario,
    SUM(CASE WHEN t.estado = 'Pendiente' THEN 1 ELSE 0 END) AS tareas_pendientes,
    SUM(CASE WHEN t.estado = 'Completada' THEN 1 ELSE 0 END) AS tareas_completadas
FROM usuarios u
LEFT JOIN tareas t ON u.id_usuario = t.id_usuario
GROUP BY u.nombre_usuario
ORDER BY u.nombre_usuario;
GO

-- 3. Consulta de tareas atrasadas
SELECT
    t.id_tarea,
    t.titulo,
    t.estado,
    t.fecha_creacion,
    t.fecha_vencimiento,
    u.nombre_usuario
FROM tareas t
INNER JOIN usuarios u ON t.id_usuario = u.id_usuario
WHERE t.estado = 'Pendiente'
  AND t.fecha_vencimiento < CAST(GETDATE() AS DATE)
ORDER BY t.fecha_vencimiento ASC;
GO