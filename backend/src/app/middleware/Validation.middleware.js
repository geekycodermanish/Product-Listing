const AppError = require('../utils/AppError');
const MESSAGES = require('../constants/messages');

/**
 * Validate user input for registration and updates
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateUserInput = (req, res, next) => {
    const { firstName, lastName, name, email, password, phone } = req.body;

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Phone validation regex (optional)
    const phoneRegex = /^\+?[\d\s-()]+$/;

    if (req.method === 'POST') {
        // Support both old (name) and new (firstName, lastName) structure
        if (name) {
            if (name.trim().length < 2) {
                return next(new AppError(MESSAGES.ERROR.NAME_TOO_SHORT, 400));
            }
        } else {
            if (!firstName || firstName.trim().length < 2) {
                return next(new AppError('First name must be at least 2 characters long', 400));
            }

            if (!lastName || lastName.trim().length < 2) {
                return next(new AppError('Last name must be at least 2 characters long', 400));
            }
        }

        if (!email || !emailRegex.test(email)) {
            return next(new AppError(MESSAGES.ERROR.INVALID_EMAIL, 400));
        }

        if (!password || password.length < 6) {
            return next(new AppError(MESSAGES.ERROR.PASSWORD_TOO_SHORT, 400));
        }

        if (phone && !phoneRegex.test(phone)) {
            return next(new AppError('Invalid phone number format', 400));
        }
    }

    if (req.method === 'PUT') {
        if (name && name.trim().length < 2) {
            return next(new AppError(MESSAGES.ERROR.NAME_TOO_SHORT, 400));
        }

        if (firstName && firstName.trim().length < 2) {
            return next(new AppError('First name must be at least 2 characters long', 400));
        }

        if (lastName && lastName.trim().length < 2) {
            return next(new AppError('Last name must be at least 2 characters long', 400));
        }

        if (email && !emailRegex.test(email)) {
            return next(new AppError(MESSAGES.ERROR.INVALID_EMAIL, 400));
        }

        if (password) {
            return next(new AppError(MESSAGES.ERROR.PASSWORD_UPDATE_NOT_ALLOWED, 400));
        }

        if (phone && !phoneRegex.test(phone)) {
            return next(new AppError('Invalid phone number format', 400));
        }
    }

    next();
};

/**
 * Validate address input
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateAddressInput = (req, res, next) => {
    const {
        fullName,
        phone,
        altPhone,
        addressLine1,
        addressLine2,
        city,
        state,
        country,
        pincode,
        addressType,
        location
    } = req.body;

    // Required fields validation
    if (!fullName || fullName.trim().length < 2) {
        return next(new AppError('Full name must be at least 2 characters long', 400));
    }

    if (!phone || !/^\+?[\d\s-()]+$/.test(phone)) {
        return next(new AppError('Valid phone number is required', 400));
    }

    if (altPhone && !/^\+?[\d\s-()]+$/.test(altPhone)) {
        return next(new AppError('Please provide a valid alternate phone number', 400));
    }

    if (!addressLine1 || addressLine1.trim().length < 5) {
        return next(new AppError('Address line 1 must be at least 5 characters long', 400));
    }

    if (addressLine2 && addressLine2.trim().length < 2) {
        return next(new AppError('Address line 2 must be at least 2 characters long', 400));
    }

    if (!city || city.trim().length < 2) {
        return next(new AppError('City must be at least 2 characters long', 400));
    }

    if (!state || state.trim().length < 2) {
        return next(new AppError('State must be at least 2 characters long', 400));
    }

    if (!country || country.trim().length < 2) {
        return next(new AppError('Country must be at least 2 characters long', 400));
    }

    if (!pincode || !/^\d{6}$/.test(pincode)) {
        return next(new AppError('Please provide a valid 6-digit pincode', 400));
    }

    if (addressType && !['Home', 'Work', 'Other'].includes(addressType)) {
        return next(new AppError('Address type must be Home, Work, or Other', 400));
    }

    // Location validation (optional)
    if (location) {
        if (typeof location.lat !== 'number' || location.lat < -90 || location.lat > 90) {
            return next(new AppError('Valid latitude is required (-90 to 90)', 400));
        }
        if (typeof location.lng !== 'number' || location.lng < -180 || location.lng > 180) {
            return next(new AppError('Valid longitude is required (-180 to 180)', 400));
        }
    }

    next();
};

/**
 * Validate address update input
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateAddressUpdate = (req, res, next) => {
    const {
        fullName,
        phone,
        altPhone,
        addressLine1,
        addressLine2,
        city,
        state,
        country,
        pincode,
        addressType,
        location
    } = req.body;

    // Check if at least one field is provided for update
    const updateFields = Object.keys(req.body);
    if (updateFields.length === 0) {
        return next(new AppError('At least one field is required for update', 400));
    }

    // Validate fields only if they are provided (optional validation for updates)
    if (fullName !== undefined && (typeof fullName !== 'string' || fullName.trim().length < 2)) {
        return next(new AppError('Full name must be at least 2 characters long', 400));
    }

    if (phone !== undefined && !/^\+?[\d\s-()]+$/.test(phone)) {
        return next(new AppError('Please provide a valid phone number', 400));
    }

    if (altPhone !== undefined && altPhone !== null && !/^\+?[\d\s-()]+$/.test(altPhone)) {
        return next(new AppError('Please provide a valid alternate phone number', 400));
    }

    if (addressLine1 !== undefined && (typeof addressLine1 !== 'string' || addressLine1.trim().length < 5)) {
        return next(new AppError('Address line 1 must be at least 5 characters long', 400));
    }

    if (addressLine2 !== undefined && addressLine2 !== null && (typeof addressLine2 !== 'string' || addressLine2.trim().length < 2)) {
        return next(new AppError('Address line 2 must be at least 2 characters long', 400));
    }

    if (city !== undefined && (typeof city !== 'string' || city.trim().length < 2)) {
        return next(new AppError('City must be at least 2 characters long', 400));
    }

    if (state !== undefined && (typeof state !== 'string' || state.trim().length < 2)) {
        return next(new AppError('State must be at least 2 characters long', 400));
    }

    if (country !== undefined && (typeof country !== 'string' || country.trim().length < 2)) {
        return next(new AppError('Country must be at least 2 characters long', 400));
    }

    if (pincode !== undefined && !/^\d{6}$/.test(pincode)) {
        return next(new AppError('Please provide a valid 6-digit pincode', 400));
    }

    if (addressType !== undefined && !['Home', 'Work', 'Other'].includes(addressType)) {
        return next(new AppError('Address type must be Home, Work, or Other', 400));
    }

    // Location validation (optional)
    if (location !== undefined) {
        if (typeof location !== 'object' || location === null) {
            return next(new AppError('Location must be an object with lat and lng properties', 400));
        }

        if (location.lat !== undefined && (typeof location.lat !== 'number' || location.lat < -90 || location.lat > 90)) {
            return next(new AppError('Valid latitude is required (-90 to 90)', 400));
        }

        if (location.lng !== undefined && (typeof location.lng !== 'number' || location.lng < -180 || location.lng > 180)) {
            return next(new AppError('Valid longitude is required (-180 to 180)', 400));
        }
    }

    next();
};

/**
 * Validate login input
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateLoginInput = (req, res, next) => {
    const { email, password } = req.body;

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
        return next(new AppError(MESSAGES.ERROR.INVALID_EMAIL, 400));
    }

    if (!password || password.length < 1) {
        return next(new AppError('Password is required', 400));
    }

    next();
};

/**
 * Validate MongoDB ObjectId format
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateObjectId = (req, res, next) => {
    const { id, addressId } = req.params;

    if (id && !id.match(/^[0-9a-fA-F]{24}$/)) {
        return next(new AppError(MESSAGES.ERROR.INVALID_USER_ID, 400));
    }

    if (addressId && !addressId.match(/^[0-9a-fA-F]{24}$/)) {
        return next(new AppError('Invalid address ID format', 400));
    }

    next();
};

/**
 * Validate user profile update input
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateUserProfileUpdate = (req, res, next) => {
    // Define allowed fields for customer profile updates
    const allowedFields = [
        'firstName',
        'lastName',
        'phone',
        'dateOfBirth',
        'gender',
        'avatar',
        'preferences'
    ];

    // Define restricted fields that customers cannot update
    const restrictedFields = [
        'role',
        'isActive',
        'isEmailVerified',
        'isPhoneVerified',
        'email',
        'password',
        'wishlist',
        'cart',
        'orderHistory',
        'addresses',
        'lastLogin',
        'createdAt',
        'updatedAt',
        '_id',
        'id'
    ];

    // Check if any restricted fields are being updated
    const requestFields = Object.keys(req.body);
    const invalidFields = requestFields.filter(field => restrictedFields.includes(field));

    if (invalidFields.length > 0) {
        return next(new AppError(`Cannot update restricted fields: ${invalidFields.join(', ')}`, 400));
    }

    // Check if any invalid fields are being updated
    const unknownFields = requestFields.filter(field => !allowedFields.includes(field));

    if (unknownFields.length > 0) {
        return next(new AppError(`Invalid fields: ${unknownFields.join(', ')}. Allowed fields are: ${allowedFields.join(', ')}`, 400));
    }

    // Check if at least one valid field is provided
    if (requestFields.length === 0) {
        return next(new AppError('No fields provided for update', 400));
    }

    // Validate specific field formats if provided
    const { firstName, lastName, phone, gender, preferences } = req.body;

    if (firstName && (typeof firstName !== 'string' || firstName.trim().length < 2)) {
        return next(new AppError(MESSAGES.ERROR.NAME_TOO_SHORT, 400));
    }

    if (lastName && (typeof lastName !== 'string' || lastName.trim().length < 2)) {
        return next(new AppError(MESSAGES.ERROR.NAME_TOO_SHORT, 400));
    }

    if (phone && (typeof phone !== 'string' || !/^\+?[\d\s-()]+$/.test(phone))) {
        return next(new AppError('Please provide a valid phone number', 400));
    }

    if (gender && !['male', 'female', 'other'].includes(gender)) {
        return next(new AppError('Gender must be male, female, or other', 400));
    }

    if (preferences && typeof preferences !== 'object') {
        return next(new AppError('Preferences must be an object', 400));
    }

    next();
};

/**
 * Validate forgot password input
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateForgotPasswordInput = (req, res, next) => {
    const { email } = req.body;

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
        return next(new AppError(MESSAGES.ERROR.INVALID_EMAIL, 400));
    }

    next();
};

/**
 * Validate reset password input
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateResetPasswordInput = (req, res, next) => {
    const { email, otp, newPassword } = req.body;

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
        return next(new AppError(MESSAGES.ERROR.INVALID_EMAIL, 400));
    }

    if (!otp || typeof otp !== 'string' || otp.length !== 6 || !/^\d{6}$/.test(otp)) {
        return next(new AppError('Valid 6-digit OTP is required', 400));
    }

    if (!newPassword || newPassword.length < 6) {
        return next(new AppError(MESSAGES.ERROR.PASSWORD_TOO_SHORT, 400));
    }

    next();
};

/**
 * Validate product input
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateProductInput = (req, res, next) => {
    const { title, description, price, rating } = req.body;

    console.log(req.body)

    if (!title || typeof title !== 'string' || title.trim().length < 2) {
        return next(new AppError('Product title must be at least 2 characters long', 400));
    }

    if (title.trim().length > 200) {
        return next(new AppError('Product title cannot exceed 200 characters', 400));
    }

    if (!description || typeof description !== 'string' || description.trim().length < 10) {
        return next(new AppError('Product description must be at least 10 characters long', 400));
    }

    if (description.trim().length > 2000) {
        return next(new AppError('Product description cannot exceed 2000 characters', 400));
    }

    if (!price || typeof price !== 'string' || price < 0) {

        console.log(price, typeof price)
        return next(new AppError('Product price must be a positive number', 400));
    }

    if (rating !== undefined && (typeof rating !== 'string' || rating < 0 || rating > 5)) {
        return next(new AppError('Product rating must be a number between 0 and 5', 400));
    }

    // Image validation is handled by multer middleware
    // No need to validate image URL here since file upload is required

    next();
};

/**
 * Validate product update input
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
const validateProductUpdate = (req, res, next) => {
    const { title, description, price, rating } = req.body;

    // Check if at least one field is provided for update (including file upload)
    const updateFields = Object.keys(req.body);
    if (updateFields.length === 0 && !req.file) {
        return next(new AppError('At least one field is required for update', 400));
    }

    // Validate fields only if they are provided
    if (title !== undefined && (typeof title !== 'string' || title.trim().length < 2 || title.trim().length > 200)) {
        return next(new AppError('Product title must be between 2 and 200 characters', 400));
    }

    if (description !== undefined && (typeof description !== 'string' || description.trim().length < 10 || description.trim().length > 2000)) {
        return next(new AppError('Product description must be between 10 and 2000 characters', 400));
    }

    if (price !== undefined && (typeof price !== 'string' || price < 0)) {
        return next(new AppError('Product price must be a positive number', 400));
    }

    if (rating !== undefined && (typeof rating !== 'string' || rating < 0 || rating > 5)) {
        return next(new AppError('Product rating must be a number between 0 and 5', 400));
    }

    // Image validation is handled by multer middleware if file is uploaded

    next();
};

module.exports = {
    validateUserInput,
    validateAddressInput,
    validateAddressUpdate,
    validateLoginInput,
    validateObjectId,
    validateUserProfileUpdate,
    validateForgotPasswordInput,
    validateResetPasswordInput,
    validateProductInput,
    validateProductUpdate
};