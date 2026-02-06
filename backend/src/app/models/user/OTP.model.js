const mongoose = require('mongoose');
const { Schema } = mongoose;

/**
 * OTP document interface
 * @typedef {Object} IOTPDocument
 * @property {string} email - Email address for OTP
 * @property {string} otp - 6-digit OTP code
 * @property {string} type - OTP type (forgot_password, email_verification)
 * @property {Date} expiresAt - OTP expiration date
 * @property {number} attempts - Number of verification attempts
 * @property {Date} lastAttempt - Last attempt timestamp
 * @property {boolean} isUsed - Whether OTP has been used
 * @property {Date} createdAt - Document creation date
 */

const otpSchema = new Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    otp: {
        type: String,
        required: true,
        length: 6
    },
    type: {
        type: String,
        enum: ['forgot_password', 'email_verification'],
        required: true
    },
    expiresAt: {
        type: Date,
        required: true,
        default: () => new Date(Date.now() + 10 * 60 * 1000) // 10 minutes from now
    },
    attempts: {
        type: Number,
        default: 0,
        max: 5 // Maximum 5 attempts per hour
    },
    lastAttempt: {
        type: Date,
        default: Date.now
    },
    isUsed: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Index for better query performance and automatic cleanup
otpSchema.index({ email: 1, type: 1 });
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // Auto-delete expired documents

module.exports = mongoose.model('OTP', otpSchema);