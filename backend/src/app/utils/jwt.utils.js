const jwt = require('jsonwebtoken');

/**
 * JWT utility class for token operations
 */
class JWTUtils {
    static JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key';

    /**
     * Generate JWT token for user
     * @param {Object} user - User document
     * @param {string} user._id - User ID
     * @param {string} user.email - User email
     * @param {string} user.role - User role
     * @returns {string} JWT token
     */
    static generateToken(user) {
        const payload = {
            id: user._id.toString(),
            email: user.email,
            role: user.role
        };

        return jwt.sign(payload, this.JWT_SECRET, { expiresIn: '7d' });
    }

    /**
     * Verify JWT token
     * @param {string} token - JWT token to verify
     * @returns {Object} Decoded token payload
     */
    static verifyToken(token) {
        return jwt.verify(token, this.JWT_SECRET);
    }

    /**
     * Decode JWT token without verification
     * @param {string} token - JWT token to decode
     * @returns {Object|null} Decoded token payload or null
     */
    static decodeToken(token) {
        try {
            return jwt.decode(token);
        } catch (error) {
            return null;
        }
    }
}

module.exports = { JWTUtils };