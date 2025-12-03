import Candidate from '../models/candidateModel.js';

/**
 * Crear un candidato
 * @param {Object} data - Datos del candidato (name, email, score, status)
 * @returns {Object} Candidato creado
 */
export async function createCandidate(data) {
  
}

/**
 * Buscar candidato por email
 * @param {string} email - Email del candidato
 * @returns {Object|null} Candidato encontrado o null
 */
export async function getCandidateByEmail(email) {
  
}

/**
 * Actualizar puntuación de un candidato (también updated_at)
 * @param {string} email - Email del candidato
 * @param {number} score - Nueva puntuación
 * @returns {Object} Candidato actualizado
 */
export async function updateCandidateScore(email, score) {
  
}

/**
 * Obtener todos los candidatos ordenados por created_at DESC
 * @returns {Array} Lista de candidatos
 */
export async function getAllCandidates() {
  
}
