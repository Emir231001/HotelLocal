CREATE DATABASE dbhotel;

USE dbhotel;

CREATE TABLE habitacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero VARCHAR(10) NOT NULL UNIQUE,
    codigo_qr VARCHAR(100) NOT NULL UNIQUE,
    estado VARCHAR(20) NOT NULL
);

CREATE TABLE producto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    disponible BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE pedido (
    id INT AUTO_INCREMENT PRIMARY KEY,
    habitacion_id INT NOT NULL,
    fecha DATETIME NOT NULL,
    estado VARCHAR(20) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (habitacion_id) REFERENCES habitacion(id)
);

CREATE TABLE detalle_pedido (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (pedido_id) REFERENCES pedido(id),
    FOREIGN KEY (producto_id) REFERENCES producto(id)
);

CREATE TABLE espacio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    capacidad INT NOT NULL
);

CREATE TABLE reserva (
    id INT AUTO_INCREMENT PRIMARY KEY,
    espacio_id INT NOT NULL,
    habitacion_id INT NOT NULL,
    fecha DATE NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    estado VARCHAR(20) NOT NULL,
    FOREIGN KEY (espacio_id) REFERENCES espacio(id),
    FOREIGN KEY (habitacion_id) REFERENCES habitacion(id)
);

CREATE TABLE usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    clave VARCHAR(100) NOT NULL,
    rol VARCHAR(20) NOT NULL
);

-- Datos de prueba
INSERT INTO habitacion (numero, codigo_qr, estado) VALUES
('101', 'QR-101', 'DISPONIBLE'),
('204', 'QR-204', 'OCUPADA');

INSERT INTO producto (nombre, precio, categoria, disponible) VALUES
('Desayuno Peruano', 18.00, 'DESAYUNO', TRUE),
('Desayuno americano', 22.00, 'DESAYUNO', TRUE),
('Jugo de naranja', 6.00, 'BEBIDA', TRUE);

INSERT INTO espacio (nombre, capacidad) VALUES
('Sala de reuniones', 10),
('Terraza', 20);

INSERT INTO usuario (nombre, usuario, clave, rol) VALUES
('Administrador', 'admin', 'admin123', 'ADMIN');

SELECT * FROM reserva;

ALTER TABLE producto ADD COLUMN foto VARCHAR(100) NULL;
ALTER TABLE espacio ADD COLUMN foto VARCHAR(100) NULL;

CREATE TABLE servicio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(150),
    icono VARCHAR(10),
    tipo VARCHAR(20) NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE solicitud (
    id INT AUTO_INCREMENT PRIMARY KEY,
    servicio_id INT NOT NULL,
    habitacion_id INT NOT NULL,
    nota VARCHAR(255),
    fecha DATETIME NOT NULL,
    estado VARCHAR(20) NOT NULL,
    FOREIGN KEY (servicio_id) REFERENCES servicio(id),
    FOREIGN KEY (habitacion_id) REFERENCES habitacion(id)
);

-- Servicios de ejemplo (los de tu lista)
INSERT INTO servicio (nombre, descripcion, icono, tipo, activo) VALUES
('Restaurante', 'Ver menú y pedir comida', '🍽️', 'PEDIDO', TRUE),
('Desayunos', 'Solicitar desayuno', '🥐', 'PEDIDO', TRUE),
('Reservaciones', 'Reservar espacios', '📅', 'RESERVA', TRUE),
('Solicitar servicio', 'Atención a la habitación', '🛎️', 'SOLICITUD', TRUE),
('Limpieza', 'Solicitar limpieza', '🧹', 'SOLICITUD', TRUE);

-- Los productos pasan de "categoría" en texto a pertenecer a un servicio
ALTER TABLE producto ADD COLUMN servicio_id INT NULL;
ALTER TABLE producto ADD FOREIGN KEY (servicio_id) REFERENCES servicio(id);

UPDATE producto
SET servicio_id = (SELECT id FROM servicio WHERE nombre = 'Desayunos')
WHERE categoria IN ('DESAYUNO', 'BEBIDA');

UPDATE producto
SET servicio_id = (SELECT id FROM servicio WHERE nombre = 'Restaurante')
WHERE categoria = 'RESTAURANTE';

ALTER TABLE producto DROP COLUMN categoria;
USE dbhotel;

SET SQL_SAFE_UPDATES = 0;

UPDATE producto
SET servicio_id = (SELECT id FROM servicio WHERE nombre = 'Desayunos')
WHERE categoria IN ('DESAYUNO', 'BEBIDA');

UPDATE producto
SET servicio_id = (SELECT id FROM servicio WHERE nombre = 'Restaurante')
WHERE categoria = 'RESTAURANTE';

SET SQL_SAFE_UPDATES = 1;
ALTER TABLE producto DROP COLUMN categoria;
SELECT id, nombre, categoria, servicio_id FROM producto;


CREATE TABLE configuracion (
    id INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    informacion TEXT
);

INSERT INTO configuracion (id, nombre, telefono, informacion) VALUES
(1, 'Hotel Local', '51000000000',
 'Desayuno: pídelo desde la opción Desayunos y lo llevamos a tu habitación.\nEspacios comunes: reserva con anticipación desde Reservaciones.\nPara cualquier consulta, comunícate con recepción.'
 );
 
 ALTER TABLE solicitud ADD COLUMN foto VARCHAR(100) NULL;
 ALTER TABLE habitacion
  ADD COLUMN fecha_ingreso DATE NULL,
  ADD COLUMN fecha_salida DATE NULL;
  USE Dbhotel;
  SELECT id, usuario, rol FROM usuario;
  USE dbhotel;
SET SQL_SAFE_UPDATES = 0;

-- Opción A: Marcarlas como completadas (mantiene el historial)
UPDATE reserva SET estado = 'COMPLETADA' WHERE estado = 'CONFIRMADA';

-- Opción B: Borrar esas reservas de prueba antiguas por completo
-- DELETE FROM reserva WHERE fecha < CURDATE();

UPDATE reserva SET estado = 'COMPLETADA' WHERE id > 0 AND estado = 'CONFIRMADA';

  
  USE dbhotel;
SET SQL_SAFE_UPDATES = 0;

DELETE FROM reserva;

SET SQL_SAFE_UPDATES = 1;
USE dbhotel;

USE dbhotel;
SET SQL_SAFE_UPDATES = 0;
DELETE FROM reserva;
COMMIT;
SET SQL_SAFE_UPDATES = 1;

SELECT * FROM reserva;
USE dbhotel;

CREATE TABLE estancia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    habitacion_id INT NOT NULL,
    nombre_huesped VARCHAR(150) NOT NULL,
    dni VARCHAR(15) NOT NULL,
    fecha_ingreso DATE,
    fecha_salida DATE,
    estado VARCHAR(20),
    CONSTRAINT fk_estancia_habitacion
        FOREIGN KEY (habitacion_id) REFERENCES habitacion(id)
);