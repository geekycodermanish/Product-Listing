const AppError = require('../utils/AppError');
const { JWTUtils } = require('../utils/jwt.utils');
const User = require('../models/user/User.model');

/**
 * Middleware to check if user is authenticated
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return next(new AppError('Authentication required', 401));
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            return next(new AppError('Authentication required', 401));
        }

        // Verify JWT token
        const decoded = JWTUtils.verifyToken(token);
        
        // Check if user still exists and is active
        const user = await User.findById(decoded.id).select('-password');
        if (!user || !user.isActive) {
            return next(new AppError('User no longer exists or is inactive', 401));
        }

        // Add user to request
        req.user = {
            id: user._id.toString(),
            role: user.role,
            email: user.email
        };

        next();
    } catch (error) {
        return next(new AppError('Invalid token', 401));
    }
};

/**
 * Middleware to check user roles
 * @param {...string} roles - Allowed roles
 * @returns {Function} Express middleware function
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next(new AppError('Authentication required', 401));
        }

        if (!roles.includes(req.user.role)) {
            return next(new AppError('Access denied. Insufficient permissions.', 403));
        }

        next();
    };
};

/**
 * Middleware to check if user can access their own resources or is admin
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const authorizeOwnerOrAdmin = (req, res, next) => {
    if (!req.user) {
        return next(new AppError('Authentication required', 401));
    }

    const resourceUserId = req.params.id;
    const isOwner = req.user.id === resourceUserId;
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
        return next(new AppError('Access denied. You can only access your own resources.', 403));
    }

    next();
};

// Middleware specifically for admin routes
const adminOnly = authorize('admin');

// Middleware specifically for customer routes
const customerOnly = authorize('customer');

// Middleware for admin and seller routes
const adminOrSeller = authorize('admin', 'seller');

module.exports = {
    authenticate,
    authorize,
    authorizeOwnerOrAdmin,
    adminOnly,
    customerOnly,
    adminOrSeller
};