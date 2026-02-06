const nodemailer = require('nodemailer');
const AppError = require('../utils/AppError');

/**
 * Email Service class for sending emails
 */
class EmailService {
    constructor() {
        this.transporter = nodemailer.createTransporter({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });
    }

    /**
     * Send email
     * @param {Object} options - Email options
     * @param {string} options.to - Recipient email
     * @param {string} options.subject - Email subject
     * @param {string} [options.text] - Plain text content
     * @param {string} [options.html] - HTML content
     * @returns {Promise<void>}
     */
    async sendEmail(options) {
        try {
            const mailOptions = {
                from: `"${process.env.APP_NAME || 'Your App'}" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
                to: options.to,
                subject: options.subject,
                text: options.text,
                html: options.html
            };

            await this.transporter.sendMail(mailOptions);
        } catch (error) {
            console.error('Email sending failed:', error);
            throw new AppError('Failed to send email', 500);
        }
    }

    /**
     * Send OTP email
     * @param {string} email - Recipient email
     * @param {string} otp - OTP code
     * @param {string} type - OTP type (forgot_password, email_verification)
     * @returns {Promise<void>}
     */
    async sendOTPEmail(email, otp, type) {
        const subject = type === 'forgot_password'
            ? 'Password Reset OTP'
            : 'Email Verification OTP';

        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333;">${subject}</h2>
                <p>Hello,</p>
                <p>Your OTP for ${type === 'forgot_password' ? 'password reset' : 'email verification'} is:</p>
                <div style="background-color: #f4f4f4; padding: 20px; text-align: center; margin: 20px 0;">
                    <h1 style="color: #007bff; font-size: 32px; margin: 0; letter-spacing: 5px;">${otp}</h1>
                </div>
                <p><strong>This OTP will expire in 10 minutes.</strong></p>
                <p>If you didn't request this, please ignore this email.</p>
                <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
                <p style="color: #666; font-size: 12px;">
                    This is an automated message, please do not reply to this email.
                </p>
            </div>
        `;

        const text = `
            Your OTP for ${type === 'forgot_password' ? 'password reset' : 'email verification'} is: ${otp}
            
            This OTP will expire in 10 minutes.
            
            If you didn't request this, please ignore this email.
        `;

        await this.sendEmail({
            to: email,
            subject,
            text,
            html
        });
    }
}

module.exports = EmailService;