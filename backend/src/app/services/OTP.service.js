const OTP = require('../models/user/OTP.model');
// const EmailService = require('./Email.service');
const AppError = require('../utils/AppError');
const MESSAGES = require('../constants/messages');

/**
 * OTP Service class for OTP generation and verification
 */
class OTPService {
    constructor() {
        // this.emailService = new EmailService();
    }

    /**
     * Generate 6-digit OTP
     * @returns {string} Generated OTP
     * @private
     */
    generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    /**
     * Send OTP to email
     * @param {string} email - Recipient email
     * @param {string} type - OTP type (forgot_password, email_verification)
     * @returns {Promise<void>}
     */
    async sendOTP(email, type) {
        // Check rate limiting - max 5 OTPs per hour
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
        const recentOTPs = await OTP.countDocuments({
            email,
            type,
            createdAt: { $gte: oneHourAgo }
        });

        if (recentOTPs >= 5) {
            throw new AppError(MESSAGES.ERROR.OTP_RATE_LIMIT_EXCEEDED, 429);
        }

        // Invalidate any existing unused OTPs for this email and type
        await OTP.updateMany(
            { email, type, isUsed: false },
            { isUsed: true }
        );

        // Generate new OTP
        const otpCode = this.generateOTP();
        
        // Save OTP to database
        const otpDoc = new OTP({
            email,
            otp: otpCode,
            type,
            expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
        });

        await otpDoc.save();

        // Send OTP via email
        // await this.emailService.sendOTPEmail(email, otpCode, type);
    }

    /**
     * Verify OTP
     * @param {string} email - User email
     * @param {string} otp - OTP to verify
     * @param {string} type - OTP type (forgot_password, email_verification)
     * @returns {Promise<boolean>} Verification result
     */
    async verifyOTP(email, otp, type) {
        // Find the OTP
        const otpDoc = await OTP.findOne({
            email,
            otp,
            type,
            isUsed: false,
            expiresAt: { $gt: new Date() }
        });

        if (!otpDoc) {
            throw new AppError(MESSAGES.ERROR.INVALID_OR_EXPIRED_OTP, 400);
        }

        // Mark OTP as used
        otpDoc.isUsed = true;
        await otpDoc.save();

        return true;
    }

    /**
     * Clean up expired OTPs
     * @returns {Promise<void>}
     */
    async cleanupExpiredOTPs() {
        await OTP.deleteMany({
            expiresAt: { $lt: new Date() }
        });
    }
}

module.exports = OTPService;