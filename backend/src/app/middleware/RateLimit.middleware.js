const MESSAGES = require('../constants/messages');

/**
 * Rate limit store
 * @typedef {Object} RateLimitStore
 * @property {Object} [ip] - IP address as key
 * @property {number} [ip].count - Request count
 * @property {number} [ip].resetTime - Reset timestamp
 */

const rateLimit = {};

/**
 * Create rate limiter middleware
 * @param {number} windowMs - Time window in milliseconds
 * @param {number} max - Maximum requests per window
 * @returns {Function} Express middleware function
 */
const createRateLimiter = (windowMs = 15 * 60 * 1000, max = 100) => {
    return (req, res, next) => {
        const ip = req.ip || req.socket.remoteAddress || 'unknown';
        const now = Date.now();
        
        if (!rateLimit[ip]) {
            rateLimit[ip] = {
                count: 1,
                resetTime: now + windowMs
            };
            return next();
        }
        
        if (now > rateLimit[ip].resetTime) {
            rateLimit[ip] = {
                count: 1,
                resetTime: now + windowMs
            };
            return next();
        }
        
        if (rateLimit[ip].count >= max) {
            return res.status(429).json({
                success: false,
                message: MESSAGES.ERROR.TOO_MANY_REQUESTS,
                retryAfter: Math.ceil((rateLimit[ip].resetTime - now) / 1000)
            });
        }
        
        rateLimit[ip].count++;
        next();
    };
};

// Clean up old entries every hour
setInterval(() => {
    const now = Date.now();
    Object.keys(rateLimit).forEach(ip => {
        if (now > rateLimit[ip].resetTime) {
            delete rateLimit[ip];
        }
    });
}, 60 * 60 * 1000);

module.exports = createRateLimiter;