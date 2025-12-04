/** @type {import('jest').Config} */
const config = {
  // El entorno de prueba que se utilizará para las pruebas
  testEnvironment: 'node',
  transform: {
    '^.+\\.js$': 'babel-jest', // Transforma archivos JS con babel-jest
  },

  // Corrige un problema común con el mocking de módulos relativos en ES Modules.
  // Le dice a Jest cómo resolver rutas de importación que terminan en .js
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1', 
  },
};

export default config;
