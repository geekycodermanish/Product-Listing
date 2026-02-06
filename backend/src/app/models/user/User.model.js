const mongoose = require('mongoose');
const { Schema } = mongoose;
const { PasswordUtils } = require('../../utils/password.utils');

/**
 * User document interface
 * @typedef {Object} IUserDocument
 * @property {string} firstName - User's first name
 * @property {string} lastName - User's last name
 * @property {string} email - User's email address
 * @property {string} password - User's hashed password
 * @property {string} [phone] - User's phone number
 * @property {Date} [dateOfBirth] - User's date of birth
 * @property {string} [gender] - User's gender (male, female, other)
 * @property {string} [avatar] - User's avatar URL
 * @property {string} role - User's role (customer, admin, seller)
 * @property {boolean} isEmailVerified - Email verification status
 * @property {boolean} isPhoneVerified - Phone verification status
 * @property {boolean} isActive - User active status
 * @property {Array} wishlist - User's wishlist items
 * @property {Array} cart - User's cart items
 * @property {Array} orderHistory - User's order history
 * @property {Object} preferences - User's notification preferences
 * @property {Date} [lastLogin] - User's last login date
 * @property {Date} [createdAt] - Document creation date
 * @property {Date} [updatedAt] - Document update date
 * @property {Function} comparePassword - Method to compare passwords
 */

const userSchema = new Schema({
    firstName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    lastName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    phone: {
        type: String,
        trim: true,
        match: [/^\+?[\d\s-()]+$/, 'Please enter a valid phone number']
    },
    dateOfBirth: {
        type: Date
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other']
    },
    avatar: {
        type: String,
        default: null
    },
    role: {
        type: String,
        enum: ['customer', 'admin', 'seller'],
        default: 'customer'
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    isPhoneVerified: {
        type: Boolean,
        default: false
    },
    isActive: {
        type: Boolean,
        default: true
    },

    wishlist: [{
        type: Schema.Types.ObjectId,
        ref: 'Product'
    }],
    cart: [{
        type: Schema.Types.ObjectId,
        ref: 'CartItem'
    }],
    orderHistory: [{
        type: Schema.Types.ObjectId,
        ref: 'Order'
    }],
    preferences: {
        newsletter: { type: Boolean, default: true },
        smsNotifications: { type: Boolean, default: false },
        emailNotifications: { type: Boolean, default: true }
    },
    lastLogin: {
        type: Date
    }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    this.password = await PasswordUtils.hashPassword(this.password);
    next();
});

// Instance method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await PasswordUtils.comparePassword(candidatePassword, this.password);
};

// Index for better query performance
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ isActive: 1 });

module.exports = mongoose.model('User', userSchema);