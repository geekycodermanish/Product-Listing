const User = require('../models/user/User.model');
const AppError = require('../utils/AppError');
const MESSAGES = require('../constants/messages');

/**
 * Base User Service class
 */
class UserService {
    /**
     * Create a new user
     * @param {Object} userData - User data object
     * @returns {Promise<Object>} Created user document
     */
    async createUser(userData) {
        // Check if user already exists
        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) {
            throw new AppError(MESSAGES.ERROR.USER_ALREADY_EXISTS, 400);
        }

        const user = new User(userData);
        return await user.save();
    }

    /**
     * Get user by ID
     * @param {string} id - User ID
     * @returns {Promise<Object|null>} User document or null
     */
    async getUserById(id) {
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }
        
        return await User.findById(id);
    }

    /**
     * Get all users
     * @returns {Promise<Array>} Array of user documents
     */
    async getAllUsers() {
        return await User.find().select('-password');
    }

    /**
     * Update user by ID
     * @param {string} id - User ID
     * @param {Object} updateData - Update data object
     * @returns {Promise<Object|null>} Updated user document or null
     */
    async updateUser(id, updateData) {
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        // Don't allow password updates through this method
        if (updateData.password) {
            throw new AppError(MESSAGES.ERROR.PASSWORD_UPDATE_NOT_ALLOWED, 400);
        }

        // Check if email is being updated and if it already exists
        if (updateData.email) {
            const existingUser = await User.findOne({ 
                email: updateData.email, 
                _id: { $ne: id } 
            });
            if (existingUser) {
                throw new AppError(MESSAGES.ERROR.USER_ALREADY_EXISTS, 400);
            }
        }

        return await User.findByIdAndUpdate(
            id, 
            updateData, 
            { 
                new: true, 
                runValidators: true 
            }
        ).select('-password');
    }

    /**
     * Delete user by ID
     * @param {string} id - User ID
     * @returns {Promise<Object|null>} Deleted user document or null
     */
    async deleteUser(id) {
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }
        
        return await User.findByIdAndDelete(id);
    }

    /**
     * Get user by email
     * @param {string} email - User email
     * @returns {Promise<Object|null>} User document or null
     */
    async getUserByEmail(email) {
        return await User.findOne({ email });
    }
}

module.exports = UserService;