const User = require('../../models/user/User.model');
const AppError = require('../../utils/AppError');
const MESSAGES = require('../../constants/messages');

/**
 * Admin User Service class
 */
class AdminUserService {
    /**
     * Create a new user (any role)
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
        
        return await User.findById(id).select('-password');
    }

    /**
     * Get all users with pagination and filters
     * @param {Object} filters - Filter criteria
     * @param {number} page - Page number
     * @param {number} limit - Items per page
     * @param {string} search - Search term
     * @returns {Promise<Object>} Pagination result object
     */
    async getAllUsers(filters = {}, page = 1, limit = 10, search) {
        const skip = (page - 1) * limit;
        
        // Build query
        let query = { ...filters };
        
        if (search) {
            query.$or = [
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        const [users, total] = await Promise.all([
            User.find(query)
                .select('-password')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),
            User.countDocuments(query)
        ]);

        const totalPages = Math.ceil(total / limit);

        return {
            users,
            total,
            pagination: {
                page,
                limit,
                totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1
            }
        };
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
     * Toggle user active status
     * @param {string} id - User ID
     * @returns {Promise<Object|null>} Updated user document or null
     */
    async toggleUserStatus(id) {
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        const user = await User.findById(id);
        if (!user) {
            return null;
        }

        user.isActive = !user.isActive;
        return await user.save();
    }

    /**
     * Verify user email
     * @param {string} id - User ID
     * @returns {Promise<Object|null>} Updated user document or null
     */
    async verifyUserEmail(id) {
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        return await User.findByIdAndUpdate(
            id,
            { isEmailVerified: true },
            { new: true }
        ).select('-password');
    }

    /**
     * Verify user phone
     * @param {string} id - User ID
     * @returns {Promise<Object|null>} Updated user document or null
     */
    async verifyUserPhone(id) {
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        return await User.findByIdAndUpdate(
            id,
            { isPhoneVerified: true },
            { new: true }
        ).select('-password');
    }

    /**
     * Get user statistics
     * @returns {Promise<Object>} User statistics object
     */
    async getUserStats() {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const [
            totalUsers,
            activeUsers,
            customerCount,
            adminCount,
            sellerCount,
            verifiedEmails,
            verifiedPhones,
            recentRegistrations
        ] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ isActive: true }),
            User.countDocuments({ role: 'customer' }),
            User.countDocuments({ role: 'admin' }),
            User.countDocuments({ role: 'seller' }),
            User.countDocuments({ isEmailVerified: true }),
            User.countDocuments({ isPhoneVerified: true }),
            User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } })
        ]);

        return {
            totalUsers,
            activeUsers,
            inactiveUsers: totalUsers - activeUsers,
            customerCount,
            adminCount,
            sellerCount,
            verifiedEmails,
            verifiedPhones,
            recentRegistrations
        };
    }

    /**
     * Get user by email
     * @param {string} email - User email
     * @returns {Promise<Object|null>} User document or null
     */
    async getUserByEmail(email) {
        return await User.findOne({ email });
    }

    /**
     * Get users by role
     * @param {string} role - User role (customer, admin, seller)
     * @returns {Promise<Array>} Array of user documents
     */
    async getUsersByRole(role) {
        return await User.find({ role }).select('-password');
    }

    /**
     * Bulk update users
     * @param {Array} userIds - Array of user IDs
     * @param {Object} updateData - Update data object
     * @returns {Promise<Object>} Update result
     */
    async bulkUpdateUsers(userIds, updateData) {
        return await User.updateMany(
            { _id: { $in: userIds } },
            updateData
        );
    }

    /**
     * Search users by term
     * @param {string} searchTerm - Search term
     * @param {number} limit - Result limit
     * @returns {Promise<Array>} Array of user documents
     */
    async searchUsers(searchTerm, limit = 10) {
        return await User.find({
            $or: [
                { firstName: { $regex: searchTerm, $options: 'i' } },
                { lastName: { $regex: searchTerm, $options: 'i' } },
                { email: { $regex: searchTerm, $options: 'i' } }
            ]
        })
        .select('-password')
        .limit(limit);
    }
}

module.exports = AdminUserService;