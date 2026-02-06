# Forgot Password API Documentation

## Overview
The forgot password functionality allows users to reset their passwords using OTP (One-Time Password) sent via email.

## Features
- **Rate Limiting**: Maximum 5 OTP requests per hour per email
- **OTP Expiration**: OTPs expire after 10 minutes
- **Email Validation**: Validates email format and user existence
- **Secure OTP**: 6-digit numeric OTP
- **Auto Cleanup**: Expired OTPs are automatically removed from database

## API Endpoints

### 1. Request Password Reset OTP
**POST** `/api/v1/users/forgot-password`

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "OTP sent successfully to your email",
  "data": {}
}
```

**Error Responses:**
- `400`: Invalid email format
- `404`: No account found with this email address
- `429`: Too many OTP requests (rate limit exceeded)

### 2. Reset Password with OTP
**POST** `/api/v1/users/reset-password`

**Request Body:**
```json
{
  "email": "user@example.com",
  "otp": "123456",
  "newPassword": "newSecurePassword123"
}
```

**Success Response (200):**
```json
{
  "status": "success",
  "message": "Password reset successfully",
  "data": {}
}
```

**Error Responses:**
- `400`: Invalid email, OTP format, or password too short
- `400`: Invalid or expired OTP
- `404`: No account found with this email address

## Environment Variables
Add these to your `.env` file:

```env
# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
APP_NAME=Your App Name
```

## Rate Limiting Rules
- Maximum 5 OTP requests per email per hour
- OTP expires after 10 minutes
- Each OTP can only be used once
- Previous unused OTPs are invalidated when a new one is requested

## Email Setup (Gmail Example)
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
3. Use the generated password as `SMTP_PASS`

## Database Schema
The system creates an `OTP` collection with the following structure:
- `email`: User's email address
- `otp`: 6-digit OTP code
- `type`: 'forgot_password' or 'email_verification'
- `expiresAt`: Expiration timestamp
- `attempts`: Number of attempts (for future use)
- `isUsed`: Whether OTP has been used
- `createdAt`: Creation timestamp

## Security Features
- OTPs are automatically cleaned up after expiration
- Rate limiting prevents spam/abuse
- Email validation ensures proper format
- Password strength validation (minimum 6 characters)
- OTPs are single-use only