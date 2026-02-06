const AppError = require('../utils/AppError');
const MESSAGES = require('../constants/messages');

/**
 * Middleware to handle 404 not found routes
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const notFoundMiddleware = (req, res, next) => {
    const err = new AppError(`${MESSAGES.ERROR.ROUTE_NOT_FOUND} Route: ${req.originalUrl}`, 404);
    next(err);
};

module.exports = notFoundMiddleware;