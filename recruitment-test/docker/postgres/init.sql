-- Crear schema recruitment
CREATE SCHEMA IF NOT EXISTS recruitment;

-- Tabla de candidatos (para las pruebas de Sequelize)
CREATE TABLE IF NOT EXISTS recruitment.candidates (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    score INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar datos de ejemplo
INSERT INTO recruitment.candidates (name, email, score, status) VALUES
    ('Juan Pérez', 'juan.perez@example.com', 85, 'approved'),
    ('María García', 'maria.garcia@example.com', 72, 'pending'),
    ('Carlos López', 'carlos.lopez@example.com', 45, 'rejected'),
    ('Ana Martínez', 'ana.martinez@example.com', 90, 'approved'),
    ('Luis Rodríguez', 'luis.rodriguez@example.com', 60, 'pending');

-- Crear índices
CREATE INDEX idx_candidates_email ON recruitment.candidates(email);
CREATE INDEX idx_candidates_status ON recruitment.candidates(status);

-- Comentarios informativos
COMMENT ON TABLE recruitment.candidates IS 'Tabla de candidatos para la prueba técnica';
COMMENT ON COLUMN recruitment.candidates.score IS 'Puntuación del candidato (0-100)';
COMMENT ON COLUMN recruitment.candidates.status IS 'Estado del candidato: pending, approved, rejected';
