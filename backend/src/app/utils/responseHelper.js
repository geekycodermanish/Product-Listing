const MESSAGES = require('../constants/messages');

/**
 * Response helper class for consistent API responses
 */
class ResponseHelper {
    /**
     * Send success response
     * @param {Object} res - Express response object
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Success message
     * @param {any} data - Response data
     * @returns {Object} Express response
     */
    static success(res, statusCode = 200, message = MESSAGES.SUCCESS.OPERATION_SUCCESS, data = null) {
        const response = {
            success: true,
            message
        };

        if (data !== null) {
            response.data = data;
        }

        return res.status(statusCode).json(response);
    }

    /**
     * Send success response with count
     * @param {Object} res - Express response object
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Success message
     * @param {any} data - Response data
     * @param {number} count - Results count
     * @returns {Object} Express response
     */
    static successWithCount(res, statusCode = 200, message = MESSAGES.SUCCESS.OPERATION_SUCCESS, data = null, count = 0) {
        const response = {
            success: true,
            message,
            results: count
        };

        if (data !== null) {
            response.data = data;
        }

        return res.status(statusCode).json(response);
    }

    /**
     * Send error response
     * @param {Object} res - Express response object
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Error message
     * @param {any} errors - Error details
     * @returns {Object} Express response
     */
    static error(res, statusCode = 500, message = MESSAGES.ERROR.INTERNAL_SERVER_ERROR, errors = null) {
        const response = {
            success: false,
            message
        };

        if (errors !== null) {
            response.errors = errors;
        }

        return res.status(statusCode).json(response);
    }

    /**
     * Send validation error response
     * @param {Object} res - Express response object
     * @param {any} errors - Validation errors
     * @returns {Object} Express response
     */
    static validationError(res, errors) {
        return res.status(400).json({
            success: false,
            message: MESSAGES.ERROR.VALIDATION_ERROR,
            errors
        });
    }

    /**
     * Send not found response
     * @param {Object} res - Express response object
     * @param {string} message - Not found message
     * @returns {Object} Express response
     */
    static notFound(res, message = MESSAGES.ERROR.USER_NOT_FOUND) {
        return res.status(404).json({
            success: false,
            message
        });
    }

    /**
     * Send unauthorized response
     * @param {Object} res - Express response object
     * @param {string} message - Unauthorized message
     * @returns {Object} Express response
     */
    static unauthorized(res, message = MESSAGES.ERROR.INVALID_TOKEN) {
        return res.status(401).json({
            success: false,
            message
        });
    }

    /**
     * Send forbidden response
     * @param {Object} res - Express response object
     * @param {string} message - Forbidden message
     * @returns {Object} Express response
     */
    static forbidden(res, message = 'Access denied') {
        return res.status(403).json({
            success: false,
            message
        });
    }

    /**
     * Send too many requests response
     * @param {Object} res - Express response object
     * @param {number|null} retryAfter - Retry after seconds
     * @returns {Object} Express response
     */
    static tooManyRequests(res, retryAfter = null) {
        const response = {
            success: false,
            message: MESSAGES.ERROR.TOO_MANY_REQUESTS
        };

        if (retryAfter) {
            response.retryAfter = retryAfter;
        }

        return res.status(429).json(response);
    }
}

module.exports = ResponseHelper;