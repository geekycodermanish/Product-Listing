const express = require('express');
const {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    toggleUserStatus,
    getUserStats,
    verifyUserEmail,
    verifyUserPhone
} = require('../../../controllers/v1/admin/User.controller');
const { validateUserInput, validateObjectId } = require('../../../middleware/Validation.middleware');

const router = express.Router();

// User management (Admin only)
router.post('/users', validateUserInput, createUser);
router.get('/users', getAllUsers);
router.get('/users/stats', getUserStats);
router.get('/users/:id', validateObjectId, getUserById);
router.put('/users/:id', validateObjectId, updateUser);
router.delete('/users/:id', validateObjectId, deleteUser);

// User status management
router.patch('/users/:id/toggle-status', validateObjectId, toggleUserStatus);
router.patch('/users/:id/verify-email', validateObjectId, verifyUserEmail);
router.patch('/users/:id/verify-phone', validateObjectId, verifyUserPhone);

module.exports = router;