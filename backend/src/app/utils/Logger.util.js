/**
 * Logger utility class for consistent logging
 */
class Logger {
    /**
     * Log info message
     * @param {string} message - Message to log
     * @param {...any} args - Additional arguments
     */
    static info(message, ...args) {
        console.log(`[INFO] ${new Date().toISOString()}: ${message}`, ...args);
    }

    /**
     * Log error message
     * @param {string} message - Message to log
     * @param {...any} args - Additional arguments
     */
    static error(message, ...args) {
        console.error(`[ERROR] ${new Date().toISOString()}: ${message}`, ...args);
    }

    /**
     * Log warning message
     * @param {string} message - Message to log
     * @param {...any} args - Additional arguments
     */
    static warn(message, ...args) {
        console.warn(`[WARN] ${new Date().toISOString()}: ${message}`, ...args);
    }

    /**
     * Log debug message (only in development)
     * @param {string} message - Message to log
     * @param {...any} args - Additional arguments
     */
    static debug(message, ...args) {
        if (process.env.NODE_ENV === 'development') {
            console.debug(`[DEBUG] ${new Date().toISOString()}: ${message}`, ...args);
        }
    }
}

module.exports = Logger;