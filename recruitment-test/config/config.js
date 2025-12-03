export default {
  // Configuración del servidor
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || '0.0.0.0',
  },

  // Configuración de la base de datos
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'recruitment_db',
    username: process.env.DB_USER || 'recruitment_user',
    password: process.env.DB_PASSWORD || 'recruitment_pass',
    dialect: 'postgres',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },

  // Configuración de APIs externas (ejemplos)
  externalApis: {
    weather: {
      baseUrl: 'https://api.open-meteo.com/v1',
      timeout: 4000, // 4 segundos
    },
    randomUser: {
      baseUrl: 'https://randomuser.me/api',
      timeout: 5000,
    },
  },
};
