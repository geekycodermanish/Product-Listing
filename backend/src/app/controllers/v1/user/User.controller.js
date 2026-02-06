const UserService = require('../../../services/customer/User.service');
const AddressService = require('../../../services/customer/Address.service');
const OTPService = require('../../../services/OTP.service');
const AppError = require('../../../utils/AppError');
const catchAsync = require('../../../utils/catchAsync');
const ResponseHelper = require('../../../utils/responseHelper');
const MESSAGES = require('../../../constants/messages');
const { JWTUtils } = require('../../../utils/jwt.utils');

const userService = new UserService();
const addressService = new AddressService();
const otpService = new OTPService();

// Customer registration with JWT token
const registerCustomer = catchAsync(async (req, res, next) => {
    const { firstName, lastName, email, password } = req.body;

    // Basic validation
    if (!firstName || !lastName || !email || !password) {
        return next(new AppError(MESSAGES.ERROR.REQUIRED_FIELDS, 400));
    }

    // Ensure role is customer
    const customerData = { ...req.body, role: 'customer' };
    const user = await userService.createCustomer(customerData);

    // Generate JWT token
    const token = JWTUtils.generateToken(user);

    const userData = {
        user: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
        },
        token
    };

    return ResponseHelper.success(res, 201, MESSAGES.SUCCESS.USER_CREATED, userData);
});

// Customer login
const loginCustomer = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
        return next(new AppError(MESSAGES.ERROR.REQUIRED_FIELDS, 400));
    }

    // Authenticate user
    const user = await userService.loginCustomer(email, password);

    if (!user) {
        return next(new AppError(MESSAGES.ERROR.USER_NOT_FOUND, 401));
    }

    // Generate JWT token
    const token = JWTUtils.generateToken(user);

    const userData = {
        user: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            lastLogin: user.lastLogin
        },
        token
    };

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.OPERATION_SUCCESS, userData);
});

// Get current user profile (from JWT token)
const getCurrentUser = catchAsync(async (req, res, next) => {
    if (!req.user) {
        return next(new AppError(MESSAGES.ERROR.INVALID_TOKEN, 401));
    }

    const user = await userService.getCustomerById(req.user.id);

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
            dateOfBirth: user.dateOfBirth,
            gender: user.gender,
            avatar: user.avatar,
            preferences: user.preferences,
            isEmailVerified: user.isEmailVerified,
            isPhoneVerified: user.isPhoneVerified,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        }
    };

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.USER_RETRIEVED, userData);
});

// Logout (client-side token removal, server doesn't need to do anything)
const logoutCustomer = catchAsync(async (req, res) => {
    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.OPERATION_SUCCESS, {});
});

const getCustomerProfile = catchAsync(async (req, res, next) => {
    const user = await userService.getCustomerById(req.params.id);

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
            dateOfBirth: user.dateOfBirth,
            gender: user.gender,
            avatar: user.avatar,
            preferences: user.preferences,
            isEmailVerified: user.isEmailVerified,
            isPhoneVerified: user.isPhoneVerified,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        }
    };

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.USER_RETRIEVED, userData);
});

const updateCustomerProfile = catchAsync(async (req, res, next) => {
    const user = await userService.updateCustomer(req.params.id, req.body);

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
            updatedAt: user.updatedAt
        }
    };

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.USER_UPDATED, userData);
});

// Address Management Functions

const getUserAddresses = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const addresses = await addressService.getAddressesByUserId(id);

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.ADDRESSES_RETRIEVED, { addresses });
});

const getAddressById = catchAsync(async (req, res, next) => {
    const { addressId } = req.params;

    const address = await addressService.getAddressById(addressId);

    if (!address) {
        return next(new AppError(MESSAGES.ERROR.ADDRESS_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.ADDRESS_RETRIEVED, { address });
});

const createAddress = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const addressData = {
        ...req.body,
        userId: id
    };

    const address = await addressService.createAddress(addressData);

    return ResponseHelper.success(res, 201, MESSAGES.SUCCESS.ADDRESS_CREATED, { address });
});

const updateAddress = catchAsync(async (req, res, next) => {
    const { addressId, id } = req.params;

    // Validate ownership
    const isOwner = await addressService.validateAddressOwnership(addressId, id);
    if (!isOwner) {
        return next(new AppError(MESSAGES.ERROR.ADDRESS_ACCESS_DENIED, 404));
    }

    const address = await addressService.updateAddress(addressId, req.body);

    if (!address) {
        return next(new AppError(MESSAGES.ERROR.ADDRESS_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.ADDRESS_UPDATED, { address });
});

const deleteAddress = catchAsync(async (req, res, next) => {
    const { addressId, id } = req.params;

    // Validate ownership
    const isOwner = await addressService.validateAddressOwnership(addressId, id);
    if (!isOwner) {
        return next(new AppError(MESSAGES.ERROR.ADDRESS_ACCESS_DENIED, 404));
    }

    const address = await addressService.deleteAddress(addressId);

    if (!address) {
        return next(new AppError(MESSAGES.ERROR.ADDRESS_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.ADDRESS_DELETED, {});
});

const setDefaultAddress = catchAsync(async (req, res, next) => {
    const { addressId, id } = req.params;

    // Validate ownership
    const isOwner = await addressService.validateAddressOwnership(addressId, id);
    if (!isOwner) {
        return next(new AppError(MESSAGES.ERROR.ADDRESS_ACCESS_DENIED, 404));
    }

    const address = await addressService.setDefaultAddress(id, addressId);

    if (!address) {
        return next(new AppError(MESSAGES.ERROR.ADDRESS_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.DEFAULT_ADDRESS_SET, { address });
});

const getDefaultAddress = catchAsync(async (req, res, next) => {
    const { id } = req.params;

    const address = await addressService.getDefaultAddress(id);

    if (!address) {
        return next(new AppError(MESSAGES.ERROR.NO_DEFAULT_ADDRESS, 404));
    }

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.DEFAULT_ADDRESS_RETRIEVED, { address });
});

const getAddressesByType = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const { type } = req.query;

    if (!type || !['Home', 'Work', 'Other'].includes(type)) {
        return next(new AppError(MESSAGES.ERROR.INVALID_ADDRESS_TYPE, 400));
    }

    const addresses = await addressService.getAddressesByType(id, type);

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.ADDRESSES_RETRIEVED, { addresses });
});

// Forgot Password - Send OTP
const forgotPassword = catchAsync(async (req, res, next) => {
    const { email } = req.body;

    if (!email) {
        return next(new AppError(MESSAGES.ERROR.EMAIL_REQUIRED, 400));
    }

    // Check if user exists
    const user = await userService.getCustomerByEmail(email);
    if (!user) {
        return next(new AppError(MESSAGES.ERROR.EMAIL_NOT_FOUND, 404));
    }

    // Send OTP
    await otpService.sendOTP(email, 'forgot_password');

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.OTP_SENT, {});
});

// Reset Password with OTP
const resetPassword = catchAsync(async (req, res, next) => {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
        return next(new AppError(MESSAGES.ERROR.RESET_PASSWORD_REQUIRED_FIELDS, 400));
    }

    if (newPassword.length < 6) {
        return next(new AppError(MESSAGES.ERROR.PASSWORD_TOO_SHORT, 400));
    }

    // Verify OTP
    await otpService.verifyOTP(email, otp, 'forgot_password');

    // Reset password
    const user = await userService.resetPassword(email, newPassword);
    if (!user) {
        return next(new AppError(MESSAGES.ERROR.EMAIL_NOT_FOUND, 404));
    }

    return ResponseHelper.success(res, 200, MESSAGES.SUCCESS.PASSWORD_RESET_SUCCESS, {});
});

module.exports = {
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
};