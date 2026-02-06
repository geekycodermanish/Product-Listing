/**
 * Application configuration
 * @typedef {Object} AppConfig
 * @property {number} port - Server port number
 * @property {string} env - Environment (development, production, test)
 */

const appConfig = {
    port: parseInt(process.env.PORT || '', 10),
    env: process.env.NODE_ENV || 'development'
};

module.exports = appConfig;