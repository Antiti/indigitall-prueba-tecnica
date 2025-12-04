import Candidate from '../models/candidateModel.js';
import Sequelize, { Op } from 'sequelize'; // Op se importa correctamente aquí

/**
 * Crear un candidato
 * @param {Object} data - Datos del candidato (name, email, score, status)
 * @returns {Object} Candidato creado
 */
async function createCandidate(data) {
    try {
        const newCandidate = await Candidate.create(data);
        return newCandidate;
    } catch (error) {
        throw error;
    }
}

/**
 * Buscar candidato por email
 * @param {string} email - Email del candidato
 * @returns {Object|null} Candidato encontrado o null
 */
async function getCandidateByEmail(email) {
    try {
        const candidate = await Candidate.findOne({
            where: { email: email }
        });
        return candidate;
    } catch (error) {
        throw error;
    }
}

/**
 * Actualizar puntuación de un candidato (también updated_at)
 * @param {string} email - Email del candidato
 * @param {number} score - Nueva puntuación
 * @returns {Object} Candidato actualizado
 */
async function updateCandidateScore(email, score) {
    try {
        const [rowsUpdated] = await Candidate.update(
            { score: score },
            { where: { email: email } }
        );

        if (rowsUpdated === 0) {
            const error = new Error(`Candidato con email ${email} no encontrado.`);
            error.statusCode = 404; // Etiquetar el error para el Controller
            throw error;
        }

        const updatedCandidate = await getCandidateByEmail(email);
        return updatedCandidate;

    } catch (error) {
        throw error;
    }
}

/**
 * Obtener todos los candidatos ordenados por created_at DESC
 * @returns {Array} Lista de candidatos
 */
async function getAllCandidates() {
    try {
        const candidates = await Candidate.findAll({
            order: [
                ['created_at', 'DESC']
            ]
        });
        return candidates;
    }
    catch (error) {
        throw error;
    }
}

/**
 * Actualizar el status de todos los candidatos basándose en el score.
 * (TAREA 3)
 * @param {number} minScore - Puntuación mínima para ser aprobado.
 * @returns {Object} Objeto con la cantidad de aprobados y rechazados.
 */
async function syncCandidateStatus(minScore) {
    try {
        // CORRECCIÓN: Usar [Op.gte] en lugar de [Sequelize.Op.gte]
        const [approvedRows] = await Candidate.update(
            { status: 'approved' },
            { 
                where: { score: { [Op.gte]: minScore } } 
            }
        );

        // CORRECCIÓN: Usar [Op.lt] en lugar de [Sequelize.Op.lt]
        const [rejectedRows] = await Candidate.update(
            { status: 'rejected' },
            { 
                where: { score: { [Op.lt]: minScore } } 
            }
        );

        return {
            approved: approvedRows,
            rejected: rejectedRows
        };

    } catch (error) {
        throw error;
    }
}

/**
 * Buscar candidatos por coincidencia parcial en nombre o email.
 * (TAREA 2: Endpoint /search)
 * @param {string} query - Cadena de búsqueda.
 * @returns {Array} Lista de candidatos que coinciden.
 */
async function searchCandidates(query) {
    try {
        const candidates = await Candidate.findAll({
            where: {
                [Op.or]: [
                    { 
                        name: {
                            [Op.iLike]: `%${query}%` 
                        } 
                    },
                    { 
                        email: { [Op.iLike]: `%${query}%` }
                    }
                ]
            },
            order: [
                ['created_at', 'DESC']
            ]
        });
        return candidates;
    } catch (error) {
        throw error;
    }
}

// ✅ EXPORTACIÓN FINAL
export {
    createCandidate,
    getCandidateByEmail,
    updateCandidateScore,
    getAllCandidates,
    syncCandidateStatus,
    searchCandidates
};