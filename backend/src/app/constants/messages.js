/**
 * Application messages constants
 * @typedef {Object} Messages
 * @property {Object} SUCCESS - Success messages
 * @property {Object} ERROR - Error messages  
 * @property {Object} STATUS - Status messages
 */

const MESSAGES = {
    // Success Messages
    SUCCESS: {
        USER_CREATED: 'User created successfully',
        USER_RETRIEVED: 'User retrieved successfully',
        USERS_RETRIEVED: 'Users retrieved successfully',
        USER_UPDATED: 'User updated successfully',
        USER_DELETED: 'User deleted successfully',
        OPERATION_SUCCESS: 'Operation completed successfully',
        ADDRESS_CREATED: 'Address created successfully',
        ADDRESS_RETRIEVED: 'Address retrieved successfully',
        ADDRESSES_RETRIEVED: 'Addresses retrieved successfully',
        ADDRESS_UPDATED: 'Address updated successfully',
        ADDRESS_DELETED: 'Address deleted successfully',
        DEFAULT_ADDRESS_SET: 'Default address updated successfully',
        DEFAULT_ADDRESS_RETRIEVED: 'Default address retrieved successfully',
        OTP_SENT: 'OTP sent successfully to your email',
        PASSWORD_RESET_SUCCESS: 'Password reset successfully'
    },

    // Error Messages
    ERROR: {
        // User related errors
        USER_NOT_FOUND: 'No user found with that ID',
        USER_ALREADY_EXISTS: 'User with this email already exists',
        INVALID_USER_ID: 'Invalid user ID format',
        INVALID_ADDRESS_ID: 'Invalid address ID format',

        // Validation errors
        NAME_REQUIRED: 'Name is required',
        EMAIL_REQUIRED: 'Email is required',
        PASSWORD_REQUIRED: 'Password is required',
        INVALID_EMAIL: 'Please provide a valid email address',
        PASSWORD_TOO_SHORT: 'Password must be at least 6 characters long',
        NAME_TOO_SHORT: 'Name must be at least 2 characters long',
        PASSWORD_UPDATE_NOT_ALLOWED: 'Password cannot be updated through this endpoint',

        // General errors
        VALIDATION_ERROR: 'Validation Error',
        DUPLICATE_FIELD: 'Duplicate field value',
        INTERNAL_SERVER_ERROR: 'Internal Server Error',
        SOMETHING_WENT_WRONG: 'Something went wrong!',
        ROUTE_NOT_FOUND: "Can't find this route on this server!",

        // Rate limiting
        TOO_MANY_REQUESTS: 'Too many requests, please try again later.',

        // Authentication (for future use)
        INVALID_TOKEN: 'Invalid token. Please log in again!',
        TOKEN_EXPIRED: 'Your token has expired! Please log in again.',

        // Database errors
        DATABASE_CONNECTION_ERROR: 'Database connection error',
        CAST_ERROR: 'Invalid data format',

        // Required fields
        REQUIRED_FIELDS: 'Required fields are missing',
        RESET_PASSWORD_REQUIRED_FIELDS: 'Email, OTP, and new password are required',

        // Address related errors
        ADDRESS_NOT_FOUND: 'Address not found',
        ADDRESS_ACCESS_DENIED: 'Address not found or access denied',
        NO_DEFAULT_ADDRESS: 'No default address found',
        INVALID_ADDRESS_TYPE: 'Valid address type is required (Home, Work, Other)',

        // OTP related errors
        INVALID_OR_EXPIRED_OTP: 'Invalid or expired OTP',
        OTP_RATE_LIMIT_EXCEEDED: 'Too many OTP requests. Please try again after 1 hour',
        EMAIL_NOT_FOUND: 'No account found with this email address'
    },

    // Status Messages
    STATUS: {
        SUCCESS: 'success',
        FAIL: 'fail',
        ERROR: 'error'
    }
};

module.exports = MESSAGES;