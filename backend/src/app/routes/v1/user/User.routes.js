const express = require('express');
const {
    registerCustomer,
    loginCustomer,
    getCurrentUser,
    logoutCustomer,
    getCustomerProfile,
    updateCustomerProfile,
    getUserAddresses,
    getAddressById,
    createAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
    getDefaultAddress,
    getAddressesByType,
    forgotPassword,
    resetPassword
} = require('../../../controllers/v1/user/User.controller');
const { 
    validateUserInput, 
    validateLoginInput, 
    validateObjectId, 
    validateUserProfileUpdate, 
    validateAddressInput, 
    validateAddressUpdate, 
    validateForgotPasswordInput, 
    validateResetPasswordInput 
} = require('../../../middleware/Validation.middleware');
const { authenticate, authorizeOwnerOrAdmin } = require('../../../middleware/Auth.middleware');

const router = express.Router();

// Authentication routes (no auth required)
router.post('/register', validateUserInput, registerCustomer);
router.post('/login', validateLoginInput, loginCustomer);
router.post('/forgot-password', validateForgotPasswordInput, forgotPassword);
router.post('/reset-password', validateResetPasswordInput, resetPassword);

// Protected routes (authentication required)
router.get('/me', authenticate, getCurrentUser);
router.post('/logout', authenticate, logoutCustomer);
router.get('/profile/:id', authenticate, authorizeOwnerOrAdmin, validateObjectId, getCustomerProfile);
router.put('/profile/:id', authenticate, authorizeOwnerOrAdmin, validateObjectId, validateUserProfileUpdate, updateCustomerProfile);

// Address management (protected)
router.get('/profile/:id/addresses', authenticate, authorizeOwnerOrAdmin, validateObjectId, getUserAddresses);
router.get('/profile/:id/addresses/default', authenticate, authorizeOwnerOrAdmin, validateObjectId, getDefaultAddress);
router.get('/profile/:id/addresses/type', authenticate, authorizeOwnerOrAdmin, validateObjectId, getAddressesByType);
router.get('/addresses/:addressId', authenticate, validateObjectId, getAddressById);
router.post('/profile/:id/addresses', authenticate, authorizeOwnerOrAdmin, validateObjectId, validateAddressInput, createAddress);
router.put('/profile/:id/addresses/:addressId', authenticate, authorizeOwnerOrAdmin, validateObjectId, validateAddressUpdate, updateAddress);
router.patch('/profile/:id/addresses/:addressId/default', authenticate, authorizeOwnerOrAdmin, validateObjectId, setDefaultAddress);
router.delete('/profile/:id/addresses/:addressId', authenticate, authorizeOwnerOrAdmin, validateObjectId, deleteAddress);

module.exports = router;