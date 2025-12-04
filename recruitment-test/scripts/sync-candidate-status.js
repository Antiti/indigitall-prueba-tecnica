// scripts/sync-candidate-status.js

import sequelize from '../common/db.js';
import * as candidateService from '../services/candidateService.js';
import logger from '../utils/logger.js';

// Define la puntuación mínima para la aprobación (Requisito de la tarea)
const MIN_SCORE_THRESHOLD = 80; 

async function runSync() {
    try {
        logger.info('Iniciando sincronización de estado de candidatos...');
        
        // 1. Conectar y autenticar la DB
        await sequelize.authenticate();
        logger.info('Conexión a la base de datos establecida.');

        // 2. Ejecutar la lógica de sincronización del servicio
        const results = await candidateService.syncCandidateStatus(MIN_SCORE_THRESHOLD);

        logger.info(`Sincronización completada:`);
        logger.info(`- Aprobados (score >= ${MIN_SCORE_THRESHOLD}): ${results.approved} candidatos`);
        logger.info(`- Rechazados (score < ${MIN_SCORE_THRESHOLD}): ${results.rejected} candidatos`);

        // 3. Salir del proceso indicando éxito
        process.exit(0);

    } catch (error) {
        logger.error('Error fatal durante la sincronización:', error);
        // 4. Salir del proceso indicando fallo
        process.exit(1);
    }
}

// Ejecutar la función principal
runSync();