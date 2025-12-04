import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import swaggerUi from 'swagger-ui-express';
import YAML from 'js-yaml';
import config from '../config/config.js';
import logger from '../utils/logger.js';
import sequelize from '../common/db.js';

import CandidateController from './controllers/candidateController.js';

// Para obtener __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares básicos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging simple
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Cargar OpenAPI spec si existe
try {
  const openapiPath = path.join(__dirname, 'openapi', 'api.yaml');
  if (fs.existsSync(openapiPath)) {
    const openapiSpec = YAML.load(fs.readFileSync(openapiPath, 'utf8'));
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));
    logger.info('Swagger UI disponible en /api-docs');
  }
} catch (error) {
  logger.error('Error cargando OpenAPI spec', error);
}

// TODO: Aquí el candidato debe agregar sus rutas
// Ejemplo genérico de cómo agregar rutas:
//
// import UserController from './controllers/userController.js';
//
app.get('/candidates', CandidateController.getAllCandidates);
app.post('/candidates', CandidateController.createCandidate);
app.get('/candidates/search', CandidateController.searchCandidates);
// app.get('/products/:id', ProductController.getById);
// app.delete('/products/:id', ProductController.delete);
//
// Adapta esto para tus endpoints de candidates

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint no encontrado',
  });
});

// Manejo de errores generales
app.use((err, req, res, next) => {
  logger.error('Error en la aplicación', err);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
  });
});

// Función para iniciar el servidor
async function startServer() {
  try {
    // Probar conexión a la base de datos
    await sequelize.authenticate();
    logger.info('Conexión a la base de datos establecida correctamente');

    // Iniciar servidor
    const { port, host } = config.server;
    app.listen(port, host, () => {
      logger.info(`Servidor corriendo en http://${host}:${port}`);
      logger.info(`Health check: http://${host}:${port}/health`);
      if (fs.existsSync(path.join(__dirname, 'openapi', 'api.yaml'))) {
        logger.info(`API Docs: http://${host}:${port}/api-docs`);
      }
    });
  } catch (error) {
    logger.error('No se pudo iniciar el servidor', error);
    process.exit(1);
  }
}

startServer();

export default app;
