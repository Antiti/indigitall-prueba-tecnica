import { Sequelize } from 'sequelize';
import config from '../config/config.js';

const { database, username, password, host, port, dialect, logging, pool } = config.database;

const sequelize = new Sequelize(database, username, password, {
  host,
  port,
  dialect,
  logging,
  pool,
  define: {
    freezeTableName: true,
    timestamps: false,
  },
});

export default sequelize;
