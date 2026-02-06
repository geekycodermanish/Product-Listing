# JWT Authentication Implementation

## Overview
This implementation adds JWT (JSON Web Token) authentication for customer users in the application. When customers register or login, they receive a JWT token that must be included in subsequent requests to access protected routes.

## Features Added

### 1. JWT Token Generation
- Tokens are generated during both registration and login
- Tokens include user ID, email, and role
- Default expiration: 7 days (configurable via JWT_EXPIRES_IN env variable)

### 2. Password Security
- Passwords are hashed using bcrypt with 12 salt rounds
- Passwords are automatically hashed before saving to database
- Password comparison method added to User model

### 3. Authentication Middleware
- `authenticate` middleware verifies JWT tokens
- Checks if user still exists and is active
- Adds user information to request object

### 4. New API Endpoints

#### Authentication Routes (No auth required)
- `POST /api/v1/customer/register` - Register new customer (returns JWT token)
- `POST /api/v1/customer/login` - Login customer (returns JWT token)

#### Protected Routes (JWT token required)
- `GET /api/v1/customer/me` - Get current user profile
- `POST /api/v1/customer/logout` - Logout (client-side token removal)
- All existing profile, address, and wishlist routes now require authentication

## Environment Variables
Add these to your `.env` file:

```
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

## API Usage Examples

### Register Customer
```bash
curl -X POST http://localhost:8090/api/v1/customer/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe", 
    "email": "john@example.com",
    "password": "password123",
    "phone": "+1234567890"
  }'
```

Response:
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "user": {
      "id": "...",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "role": "customer"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login Customer
```bash
curl -X POST http://localhost:8090/api/v1/customer/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Access Protected Route
```bash
curl -X GET http://localhost:8090/api/v1/customer/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

## Security Features
- JWT tokens expire after 7 days by default
- Passwords are hashed with bcrypt (12 salt rounds)
- Authentication middleware validates token and user status
- Protected routes require valid JWT token
- User authorization checks (owner or admin access)

## Files Modified/Added
- `src/app/utils/jwt.utils.ts` - JWT utility functions
- `src/app/utils/password.utils.ts` - Password hashing utilities
- `src/app/models/User.model.ts` - Added password hashing and comparison
- `src/app/middleware/Auth.middleware.ts` - Updated JWT authentication
- `src/app/middleware/Validation.middleware.ts` - Added login validation
- `src/app/controllers/v1/customer/User.controller.ts` - Added login/auth endpoints
- `src/app/routes/v1/customer/User.routes.ts` - Added auth routes and protection
- `src/app/services/customer/User.service.ts` - Added login method
- `.env` and `.env.example` - Added JWT configuration

## Next Steps
1. Test the authentication endpoints
2. Implement token refresh mechanism (optional)
3. Add email verification for new registrations
4. Implement password reset functionality
5. Add rate limiting for authentication endpoints