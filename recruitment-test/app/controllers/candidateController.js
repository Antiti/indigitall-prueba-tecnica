import ResponseHelper from '../../utils/responseHelper.js';
import * as candidateService from '../../services/candidateService.js';
import logger from '../../utils/logger.js';

/**
 * Controlador de Candidatos
 * * Usa candidateService para trabajar con los datos
 * y ResponseHelper para las respuestas HTTP
 */
class CandidateController {
    
    // ==========================================================
    // TAREA 2: CRUD BÁSICO Y CONSULTAS
    // ==========================================================

    /**
     * GET /candidates - Obtener todos los candidatos
     */
    static async getAllCandidates(req, res) {
        try {
            const candidates = await candidateService.getAllCandidates();
            return ResponseHelper.ok(req, res, candidates);
        } catch (error) {
            logger.error('Error en GET /candidates:', error);
            return ResponseHelper.serverError(req, res, 'Error al obtener la lista de candidatos.');
        }
    }

    /**
     * POST /candidates - Crear un nuevo candidato
     */
    static async createCandidate(req, res) {
        const { name, email, score } = req.body;

        if (!name || !email) {
            return ResponseHelper.badRequest(req, res, 'El nombre y el correo electrónico son campos obligatorios.');
        }

        const data = { 
            name, 
            email, 
            score: score !== undefined ? score : 0
        }; 

        try {
            const newCandidate = await candidateService.createCandidate(data);
            
            // Asumiendo que el servicio Hubspot se llama desde aquí o en un proceso posterior
            // Si tuvieras que integrar Hubspot aquí, sería:
            // await hubspotService.upsertContact({ name, email, score });
            
            return ResponseHelper.created(req, res, newCandidate);
        } catch (error) {
            logger.error('Error en POST /candidates:', error);
            
            if (error.name === 'SequelizeUniqueConstraintError') {
                return ResponseHelper.badRequest(req, res, 'El correo electrónico ya está registrado.');
            }

            return ResponseHelper.serverError(req, res, 'Error al crear el candidato.');
        }
    }
    
    /**
     * PATCH /candidates/{email} - Actualizar la puntuación de un candidato
     */
    static async updateCandidateScore(req, res) {
        const { email } = req.params; // Capturado de la URL
        const { score } = req.body;

        if (score === undefined || score === null || typeof score !== 'number') {
            return ResponseHelper.badRequest(req, res, 'La puntuación (score) es obligatoria y debe ser un número.');
        }

        try {
            const updatedCandidate = await candidateService.updateCandidateScore(email, score);
            
            // Devuelve 200 OK con el candidato actualizado
            return ResponseHelper.ok(req, res, updatedCandidate);

        } catch (error) {
            logger.error(`Error en PATCH /candidates/${email}:`, error);
            
            // Si el error fue etiquetado con 404 en el servicio
            if (error.statusCode === 404) {
                return ResponseHelper.notFound(req, res, error.message);
            }

            return ResponseHelper.serverError(req, res, 'Error al actualizar la puntuación del candidato.');
        }
    }

    /**
     * GET /candidates/search - Buscar candidatos por nombre o email
     */
    static async searchCandidates(req, res) {
        try {
            const query = req.query.q;
            
            if (!query) {
                // CORRECCIÓN: Usar ResponseHelper
                return ResponseHelper.badRequest(req, res, 'El parámetro de búsqueda "q" es obligatorio.');
            }
            
            const candidates = await candidateService.searchCandidates(query);

            // CORRECCIÓN: Usar ResponseHelper y pasar el count como metadata
            return ResponseHelper.ok(req, res, candidates, { count: candidates.length });

        } catch (error) {
            logger.error('Error al buscar candidatos:', error);
            // CORRECCIÓN: Usar ResponseHelper
            return ResponseHelper.serverError(req, res, 'Error interno al procesar la búsqueda.');
        }
    }

}

// Exportación final
export default {
    getAllCandidates: CandidateController.getAllCandidates,
    createCandidate: CandidateController.createCandidate,
    updateCandidateScore: CandidateController.updateCandidateScore, // Agregado
    searchCandidates: CandidateController.searchCandidates
};