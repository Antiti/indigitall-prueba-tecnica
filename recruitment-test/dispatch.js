import logger from './utils/logger.js';

if (process.argv.length !== 4) {
  logger.error('Parámetros inválidos: node dispatch.js {script} "{parameters}"');
  process.exit(1);
}

const args = process.argv;
const scriptName = args[2] || null;
const scriptArgs = args[3] || '{}';

if (scriptName === null) {
  logger.error('El script no existe en los parámetros');
  process.exit(1);
}

logger.info(`Ejecutando script: ${scriptName}`);

try {
  // Importar el script dinámicamente
  const scriptPath = `./scripts/${scriptName}.js`;
  const { default: ScriptClass } = await import(scriptPath);

  const scriptInstance = new ScriptClass(scriptArgs);
  await scriptInstance.run();

  logger.info(`Script ${scriptName} finalizado correctamente`);
  process.exit(0);
} catch (error) {
  logger.error(`Error ejecutando el script ${scriptName}:`, error);
  process.exit(1);
}
