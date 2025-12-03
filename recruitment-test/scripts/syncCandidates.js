import Automatism from '../common/automatism.js';
import logger from '../utils/logger.js';
import * as candidateService from '../services/candidateService.js';

/**
 * Script de sincronización de candidatos desde API externa
 */
class SyncCandidates extends Automatism {
  async run() {
    logger.info('========== SINCRONIZACIÓN DE CANDIDATOS ==========');
    
  }
}

export default SyncCandidates;
