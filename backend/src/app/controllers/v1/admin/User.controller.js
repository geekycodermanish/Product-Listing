const UserService = require('../../../services/admin/User.service');
const AppError = require('../../../utils/AppError');
const catchAsync = require('../../../utils/catchAsync');
const ResponseHelper = require('../../../utils/responseHelper');
const MESSAGES = require('../../../constants/messages');

const userService = new UserService();

// Admin-specific user management operations
const createUser = catchAsync(async (req, res, next) => {
    const { firstName, lastName, email, password } = req.body;

    // Basic validation
    if (!firstName || !lastName || !email || !password) {
        return next(new AppError(MESSAGES.ERROR.REQUIRED_FIELDS, 400));
    }

    const user = await userService.createUser(req.body);
    
    const userData = {
        user: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
            isActive: user.isActive,
            createdAt: user.createdAt
        }
    };

    return ResponseHelper.success(res, 201, MESSAGES.SUCCESS.USER_CREATED, userData);
});

const getAllUsers = catchAsync(async (req, res) => {
    const { page = 1, limit = 10, role, isActive, search } = req.query;
    
    const filters = {};
    if (role) filters.role = role;
    if (isActive !== undefined) filters.isActive = isActive === 'true';
    
    const users = await userService.getAllUsers(
        filters,
        parseInt(page),
        parseInt(limit),
        search
    );
    
    const usersData = {
        users: users.users.map(user => ({
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
            isActive: user.isActive,
            isEmailVerified: user.isEmailVerified,
            lastLogin: user.lastLogin,
            createdAt: user.createdAt
        })),
        pagination: users.pagination
    };

    return ResponseHelper.successWithCount(
        res, 
        200, 
        MESSAGES.SUCCESS.USERS_RETRIEVED, 
        usersData, 
        users.total
    );
});

const getUserById = catchAsync(async (req, res, next) => {
    const user = await userService.getUserById(req.params.id);
    
    if (!user) {
        return next(new AppError(MESSAGES.ERROR.USER_NOT_FOUND, 404));
    }

    const userData = {
        user: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            role: user.role,
            isActive: user.isActive,
            isEmailVerified: user.isEmailVerified,
            isPhoneVerified: user.isPhoneVerified,
            addresses: user.addresses,
            orderHistory: user.orderHistory.map(id => id.toString()),
            lastLogin: user.lastLogin,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        }
    };

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.USER_RETRIEVED, userData);
});

const updateUser = catchAsync(async (req, res, next) => {
    const user = await userService.updateUser(req.params.id, req.body);
    
    if (!user) {
        return next(new AppError(MESSAGES.ERROR.USER_NOT_FOUND, 404));
    }

    const userData = {
        user: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role,
            isActive: user.isActive,
            updatedAt: user.updatedAt
        }
    };

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.USER_UPDATED, userData);
});

const deleteUser = catchAsync(async (req, res, next) => {
    const user = await userService.deleteUser(req.params.id);
    
    if (!user) {
        return next(new AppError(MESSAGES.ERROR.USER_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.USER_DELETED, null);
});

const toggleUserStatus = catchAsync(async (req, res, next) => {
    const user = await userService.toggleUserStatus(req.params.id);
    
    if (!user) {
        return next(new AppError(MESSAGES.ERROR.USER_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, `User ${user.isActive ? 'activated' : 'deactivated'} successfully`, {
        user: {
            id: user._id,
            isActive: user.isActive
        }
    });
});

const getUserStats = catchAsync(async (req, res) => {
    const stats = await userService.getUserStats();
    
    return ResponseHelper.success(res, 200, 'User statistics retrieved successfully', { stats });
});

const verifyUserEmail = catchAsync(async (req, res, next) => {
    const user = await userService.verifyUserEmail(req.params.id);
    
    if (!user) {
        return next(new AppError(MESSAGES.ERROR.USER_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, 'User email verified successfully', {
        user: {
            id: user._id,
            isEmailVerified: user.isEmailVerified
        }
    });
});

const verifyUserPhone = catchAsync(async (req, res, next) => {
    const user = await userService.verifyUserPhone(req.params.id);
    
    if (!user) {
        return next(new AppError(MESSAGES.ERROR.USER_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, 'User phone verified successfully', {
        user: {
            id: user._id,
            isPhoneVerified: user.isPhoneVerified
        }
    });
});

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    toggleUserStatus,
    getUserStats,
    verifyUserEmail,
    verifyUserPhone
};