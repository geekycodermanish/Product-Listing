const bcrypt = require('bcryptjs');

/**
 * Password utility class for hashing and comparison
 */
class PasswordUtils {
    static SALT_ROUNDS = 12;

    /**
     * Hash a password
     * @param {string} password - Plain text password
     * @returns {Promise<string>} Hashed password
     */
    static async hashPassword(password) {
        return await bcrypt.hash(password, this.SALT_ROUNDS);
    }

    /**
     * Compare password with hash
     * @param {string} password - Plain text password
     * @param {string} hashedPassword - Hashed password
     * @returns {Promise<boolean>} True if passwords match
     */
    static async comparePassword(password, hashedPassword) {
        return await bcrypt.compare(password, hashedPassword);
    }
}

module.exports = { PasswordUtils };