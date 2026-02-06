const User = require('../../models/user/User.model');
const AppError = require('../../utils/AppError');
const MESSAGES = require('../../constants/messages');

/**
 * Customer User Service class
 */
class CustomerUserService {
    /**
     * Create a new customer
     * @param {Object} userData - User data object
     * @returns {Promise<Object>} Created user document
     */
    async createCustomer(userData) {
        // Check if user already exists
        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) {
            throw new AppError(MESSAGES.ERROR.USER_ALREADY_EXISTS, 400);
        }

        // Ensure role is customer
        const customerData = { ...userData, role: 'customer' };
        const user = new User(customerData);
        return await user.save();
    }

    /**
     * Get customer by ID
     * @param {string} id - User ID
     * @returns {Promise<Object|null>} User document or null
     */
    async getCustomerById(id) {
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        return await User.findOne({ _id: id, role: 'customer' }).select('-password');
    }

    /**
     * Update customer profile
     * @param {string} id - User ID
     * @param {Object} updateData - Update data object
     * @returns {Promise<Object|null>} Updated user document or null
     */
    async updateCustomer(id, updateData) {
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        // Don't allow password, role, or admin-only field updates through this method
        const { password, role, isActive, isEmailVerified, isPhoneVerified, ...allowedUpdates } = updateData;

        // Check if email is being updated and if it already exists
        if (allowedUpdates.email) {
            const existingUser = await User.findOne({
                email: allowedUpdates.email,
                _id: { $ne: id }
            });
            if (existingUser) {
                throw new AppError(MESSAGES.ERROR.USER_ALREADY_EXISTS, 400);
            }
        }

        return await User.findOneAndUpdate(
            { _id: id, role: 'customer' },
            allowedUpdates,
            {
                new: true,
                runValidators: true
            }
        ).select('-password');
    }

    /**
     * Get customer's wishlist
     * @param {string} userId - User ID
     * @returns {Promise<Array>} Wishlist array
     */
    async getWishlist(userId) {
        if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        const user = await User.findOne({ _id: userId, role: 'customer' })
            .populate('wishlist')
            .select('wishlist');

        return user?.wishlist || [];
    }

    /**
     * Add product to wishlist
     * @param {string} userId - User ID
     * @param {string} productId - Product ID
     * @returns {Promise<Object|null>} Updated user document or null
     */
    async addToWishlist(userId, productId) {
        if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        return await User.findOneAndUpdate(
            { _id: userId, role: 'customer' },
            { $addToSet: { wishlist: productId } },
            { new: true }
        ).select('-password');
    }

    /**
     * Remove product from wishlist
     * @param {string} userId - User ID
     * @param {string} productId - Product ID
     * @returns {Promise<Object|null>} Updated user document or null
     */
    async removeFromWishlist(userId, productId) {
        if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        return await User.findOneAndUpdate(
            { _id: userId, role: 'customer' },
            { $pull: { wishlist: productId } },
            { new: true }
        ).select('-password');
    }

    /**
     * Get customer by email
     * @param {string} email - User email
     * @returns {Promise<Object|null>} User document or null
     */
    async getCustomerByEmail(email) {
        return await User.findOne({ email, role: 'customer' });
    }

    /**
     * Update last login timestamp
     * @param {string} userId - User ID
     * @returns {Promise<void>}
     */
    async updateLastLogin(userId) {
        await User.updateOne(
            { _id: userId, role: 'customer' },
            { lastLogin: new Date() }
        );
    }

    /**
     * Login customer with email and password
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {Promise<Object|null>} User document or null
     */
    async loginCustomer(email, password) {
        // Find user with password included
        const user = await User.findOne({ email, role: 'customer', isActive: true });

        if (!user) {
            return null;
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return null;
        }

        // Update last login
        await this.updateLastLogin(user._id.toString());

        // Return user without password
        return await User.findById(user._id).select('-password');
    }

    /**
     * Reset customer password
     * @param {string} email - User email
     * @param {string} newPassword - New password
     * @returns {Promise<Object|null>} User document or null
     */
    async resetPassword(email, newPassword) {
        const user = await User.findOne({ email, role: 'customer', isActive: true });

        if (!user) {
            return null;
        }

        // Update password (will be hashed by pre-save middleware)
        user.password = newPassword;
        await user.save();

        // Return user without password
        return await User.findById(user._id).select('-password');
    }
}

module.exports = CustomerUserService;