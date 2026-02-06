const Address = require('../../models/user/Address.model');
const AppError = require('../../utils/AppError');
const MESSAGES = require('../../constants/messages');

/**
 * Customer Address Service class
 */
class AddressService {
    /**
     * Create a new address
     * @param {Object} addressData - Address data object
     * @returns {Promise<Object>} Created address document
     */
    async createAddress(addressData) {
        const address = new Address(addressData);
        return await address.save();
    }

    /**
     * Get address by ID
     * @param {string} addressId - Address ID
     * @returns {Promise<Object|null>} Address document or null
     */
    async getAddressById(addressId) {
        if (!addressId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_ADDRESS_ID, 400);
        }
        
        return await Address.findById(addressId);
    }

    /**
     * Get all addresses for a user
     * @param {string} userId - User ID
     * @returns {Promise<Array>} Array of address documents
     */
    async getAddressesByUserId(userId) {
        if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }
        
        return await Address.find({ userId }).sort({ isDefault: -1, createdAt: -1 });
    }

    /**
     * Update address by ID
     * @param {string} addressId - Address ID
     * @param {Object} updateData - Update data object
     * @returns {Promise<Object|null>} Updated address document or null
     */
    async updateAddress(addressId, updateData) {
        if (!addressId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_ADDRESS_ID, 400);
        }

        return await Address.findByIdAndUpdate(
            addressId,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );
    }

    /**
     * Delete address by ID
     * @param {string} addressId - Address ID
     * @returns {Promise<Object|null>} Deleted address document or null
     */
    async deleteAddress(addressId) {
        if (!addressId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_ADDRESS_ID, 400);
        }
        
        return await Address.findByIdAndDelete(addressId);
    }

    /**
     * Set default address for user
     * @param {string} userId - User ID
     * @param {string} addressId - Address ID to set as default
     * @returns {Promise<Object|null>} Updated address document or null
     */
    async setDefaultAddress(userId, addressId) {
        if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }
        
        if (!addressId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_ADDRESS_ID, 400);
        }

        // First, unset all default addresses for this user
        await Address.updateMany(
            { userId, isDefault: true },
            { isDefault: false }
        );

        // Then set the specified address as default
        return await Address.findByIdAndUpdate(
            addressId,
            { isDefault: true },
            { new: true }
        );
    }

    /**
     * Get default address for user
     * @param {string} userId - User ID
     * @returns {Promise<Object|null>} Default address document or null
     */
    async getDefaultAddress(userId) {
        if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }
        
        return await Address.findOne({ userId, isDefault: true });
    }

    /**
     * Get addresses by type for user
     * @param {string} userId - User ID
     * @param {string} type - Address type (Home, Work, Other)
     * @returns {Promise<Array>} Array of address documents
     */
    async getAddressesByType(userId, type) {
        if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }
        
        return await Address.find({ userId, addressType: type }).sort({ isDefault: -1, createdAt: -1 });
    }

    /**
     * Validate address ownership
     * @param {string} addressId - Address ID
     * @param {string} userId - User ID
     * @returns {Promise<boolean>} True if user owns the address
     */
    async validateAddressOwnership(addressId, userId) {
        if (!addressId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_ADDRESS_ID, 400);
        }
        
        if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
            throw new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400);
        }

        const address = await Address.findOne({ _id: addressId, userId });
        return !!address;
    }
}

module.exports = AddressService;