const AppError = require('../utils/AppError');
const MESSAGES = require('../constants/messages');

const handleCastErrorDB = (err) => {
    const message = `${MESSAGES.ERROR.CAST_ERROR}: ${err.path} = ${err.value}`;
    return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (err) => {
    const value = err.errmsg?.match(/(["'])(\\?.)*?\1/)?.[0] || 'unknown';
    const message = `${MESSAGES.ERROR.DUPLICATE_FIELD}: ${value}. Please use another value!`;
    return new AppError(message, 400);
};

const handleValidationErrorDB = (err) => {
    const errors = err.errors ? Object.values(err.errors).map(el => el.message) : [];
    const message = `${MESSAGES.ERROR.VALIDATION_ERROR}. ${errors.join('. ')}`;
    return new AppError(message, 400);
};

const handleJWTError = () =>
    new AppError(MESSAGES.ERROR.INVALID_TOKEN, 401);

const handleJWTExpiredError = () =>
    new AppError(MESSAGES.ERROR.TOKEN_EXPIRED, 401);

const sendErrorDev = (err, req, res) => {
    // API
    if (req.originalUrl.startsWith('/api')) {
        return res.status(err.statusCode).json({
            success: false,
            error: err,
            message: err.message,
            // stack: err.stack
        });
    }

    // RENDERED WEBSITE
    console.error('ERROR 💥', err);
    return res.status(err.statusCode).json({
        success: false,
        message: MESSAGES.ERROR.SOMETHING_WENT_WRONG
    });
};

const sendErrorProd = (err, req, res) => {
    // API
    if (req.originalUrl.startsWith('/api')) {
        // Operational, trusted error: send message to client
        if (err.isOperational) {
            return res.status(err.statusCode).json({
                success: false,
                message: err.message
            });
        }
        // Programming or other unknown error: don't leak error details
        console.error('ERROR 💥', err);
        return res.status(500).json({
            success: false,
            message: MESSAGES.ERROR.SOMETHING_WENT_WRONG
        });
    }

    // RENDERED WEBSITE
    // Operational, trusted error: send message to client
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
    }
    // Programming or other unknown error: don't leak error details
    console.error('ERROR 💥', err);
    return res.status(err.statusCode).json({
        success: false,
        message: MESSAGES.ERROR.SOMETHING_WENT_WRONG
    });
};

/**
 * Global error handler middleware
 * @param {Error} err - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const errorHandlerMiddleware = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV === 'development') {
        return sendErrorDev(err, req, res);
    } else {
        let error = { ...err };
        error.message = err.message;

        if (error.name === 'CastError') error = handleCastErrorDB(error);
        if (error.code === 11000) error = handleDuplicateFieldsDB(error);
        if (error.name === 'ValidationError') error = handleValidationErrorDB(error);
        if (error.name === 'JsonWebTokenError') error = handleJWTError();
        if (error.name === 'TokenExpiredError') error = handleJWTExpiredError();

        return sendErrorProd(error, req, res);
    }
};

module.exports = errorHandlerMiddleware;