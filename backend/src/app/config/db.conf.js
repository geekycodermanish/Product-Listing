const { env } = require('./validateEnv');

/**
 * Database configuration
 * @typedef {Object} DatabaseConfig
 * @property {string} url - MongoDB connection URL
 */

const dbConfig = {
    url: env.MONGODB_URL
};

module.exports = dbConfig;