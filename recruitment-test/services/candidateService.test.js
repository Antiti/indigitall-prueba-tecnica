// services/candidateService.test.js

import { jest } from '@jest/globals';
import Candidate from '../models/candidateModel.js';
import * as candidateService from './candidateService.js';
import Sequelize, { Op } from 'sequelize';

// Mock del modelo Candidate para aislar el servicio de la base de datos.
// La factory devuelve un objeto con `default` para compatibilidad con ES Modules.
jest.mock('../models/candidateModel.js', () => ({
    __esModule: true,
    default: {
        create: jest.fn(),
        findOne: jest.fn(),
        findAll: jest.fn(),
        update: jest.fn(),
    },
}));

describe('Candidate Service', () => {
    // Limpia los mocks después de cada test para evitar interferencias.
    beforeEach(() => {
        jest.clearAllMocks();
    });

    // --- Prueba de createCandidate ---
    it('should create a new candidate', async () => {
        const candidateData = { name: 'Test User', email: 'test@example.com', score: 90 };
        const mockCandidate = { id: 1, ...candidateData, status: 'pending' };

        Candidate.create.mockResolvedValue(mockCandidate);

        const result = await candidateService.createCandidate(candidateData);

        expect(Candidate.create).toHaveBeenCalledTimes(1);
        expect(Candidate.create).toHaveBeenCalledWith(candidateData);
        expect(result).toEqual(mockCandidate);
    });

    // --- Prueba de getCandidateByEmail ---
    it('should retrieve a candidate by email', async () => {
        const email = 'test@example.com';
        const mockCandidate = { id: 1, email: email, name: 'Test User' };

        Candidate.findOne.mockResolvedValue(mockCandidate);

        const result = await candidateService.getCandidateByEmail(email);

        expect(Candidate.findOne).toHaveBeenCalledWith({ where: { email } });
        expect(result).toEqual(mockCandidate);
    });

    // --- Prueba de updateCandidateScore ---
    it('should update the score and return the updated candidate', async () => {
        const email = 'update@example.com';
        const newScore = 100;
        const mockUpdatedCandidate = { id: 2, email, score: newScore, status: 'approved' };

        // Simula la actualización en la BD (devuelve el número de filas afectadas).
        Candidate.update.mockResolvedValue([1]);
        // Simula la búsqueda posterior para devolver el candidato ya actualizado.
        Candidate.findOne.mockResolvedValue(mockUpdatedCandidate);

        const result = await candidateService.updateCandidateScore(email, newScore);

        expect(Candidate.update).toHaveBeenCalledWith(
            { score: newScore },
            { where: { email } }
        );
        expect(Candidate.findOne).toHaveBeenCalledWith({ where: { email } });
        expect(result).toEqual(mockUpdatedCandidate);
    });
    
    it('should throw error if candidate to update is not found', async () => {
        const email = 'nonexistent@example.com';
        
        // Simula que `update` no encuentra al candidato (0 filas afectadas).
        Candidate.update.mockResolvedValue([0]);
        
        // Se espera que el servicio lance un error que la promesa rechazará.
        await expect(candidateService.updateCandidateScore(email, 100)).rejects.toThrow(`Candidato con email ${email} no encontrado.`);
    });


    // --- Prueba de getAllCandidates ---
    it('should retrieve all candidates ordered by created_at DESC', async () => {
        const mockCandidates = [{ id: 1, name: 'A' }, { id: 2, name: 'B' }];
        
        Candidate.findAll.mockResolvedValue(mockCandidates);

        const result = await candidateService.getAllCandidates();

        expect(Candidate.findAll).toHaveBeenCalledWith({
            order: [['created_at', 'DESC']]
        });
        expect(result).toEqual(mockCandidates);
    });

    // --- Prueba de searchCandidates ---
    it('should search candidates by name or email using LIKE operator', async () => {
        const query = 'test';
        const mockCandidates = [{ id: 1, name: 'Test User' }];
        
        Candidate.findAll.mockResolvedValue(mockCandidates);

        const result = await candidateService.searchCandidates(query);

        // Verifica que la cláusula `where` se construya correctamente para la búsqueda OR.
        expect(Candidate.findAll).toHaveBeenCalledWith(expect.objectContaining({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { email: { [Op.iLike]: `%${query}%` } }
                ]
            }
        }));
        expect(result).toEqual(mockCandidates);
    });

    // --- Prueba de syncCandidateStatus (Tarea 3) ---
    it('should correctly update candidate statuses based on score threshold', async () => {
        const minScore = 80;
        const approvedCount = 5;
        const rejectedCount = 3;

        // Simula las dos llamadas a `update` que realiza la función.
        Candidate.update.mockResolvedValueOnce([approvedCount]); // Primera llamada: 'approved'
        Candidate.update.mockResolvedValueOnce([rejectedCount]); // Segunda llamada: 'rejected'

        const result = await candidateService.syncCandidateStatus(minScore);

        // Verifica que se llamó a `update` con los criterios correctos.
        expect(Candidate.update).toHaveBeenCalledWith(
            { status: 'approved' },
            { where: { score: { [Op.gte]: minScore } } }
        );
        expect(Candidate.update).toHaveBeenCalledWith(
            { status: 'rejected' },
            { where: { score: { [Op.lt]: minScore } } }
        );
        
        expect(result).toEqual({ approved: approvedCount, rejected: rejectedCount });
        expect(Candidate.update).toHaveBeenCalledTimes(2);
    });
});
