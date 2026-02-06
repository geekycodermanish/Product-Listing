# Backend Structure - Customer & Admin Separation

This backend is organized with separate modules for customer and admin functionality to maintain clear separation of concerns and security.

## Directory Structure

```
backend/src/app/
├── controllers/v1/
│   ├── customer/
│   │   └── User.controller.ts    # Customer-specific user operations
│   └── admin/
│       └── User.controller.ts    # Admin user management operations
├── services/
│   ├── customer/
│   │   └── User.service.ts       # Customer user business logic
│   └── admin/
│       └── User.service.ts       # Admin user business logic
├── routes/v1/
│   ├── customer/
│   │   └── User.routes.ts        # Customer API routes
│   └── admin/
│       └── User.routes.ts        # Admin API routes
├── middleware/
│   ├── Auth.middleware.ts        # Authentication & authorization
│   └── Validation.middleware.ts  # Input validation
└── models/
    └── User.model.ts             # Shared user model
```

## API Endpoints

### Customer Routes (`/api/v1/customer/`)
- `POST /register` - Customer registration
- `GET /profile/:id` - Get customer profile
- `PUT /profile/:id` - Update customer profile
- `POST /profile/:id/addresses` - Add address
- `PUT /profile/:id/addresses/:addressId` - Update address
- `DELETE /profile/:id/addresses/:addressId` - Delete address
- `GET /profile/:id/wishlist` - Get wishlist
- `POST /profile/:id/wishlist` - Add to wishlist
- `DELETE /profile/:id/wishlist/:productId` - Remove from wishlist

### Admin Routes (`/api/v1/admin/`)
- `POST /users` - Create user (any role)
- `GET /users` - Get all users (with pagination & filters)
- `GET /users/stats` - Get user statistics
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user
- `PATCH /users/:id/toggle-status` - Toggle user active status
- `PATCH /users/:id/verify-email` - Verify user email
- `PATCH /users/:id/verify-phone` - Verify user phone

## User Model Features

### Enhanced User Schema
- **Personal Info**: firstName, lastName, email, phone, dateOfBirth, gender, avatar
- **Authentication**: password, role (customer/admin/seller)
- **Verification**: isEmailVerified, isPhoneVerified, isActive
- **Ecommerce**: addresses[], wishlist[], cart[], orderHistory[]
- **Preferences**: newsletter, smsNotifications, emailNotifications
- **Tracking**: lastLogin, createdAt, updatedAt

### Address Schema
- street, city, state, zipCode, country
- isDefault flag for primary address

## Security & Access Control

### Role-Based Access
- **Customer**: Can only access their own data
- **Admin**: Full access to all user data and management
- **Seller**: (Future implementation)

### Middleware
- `authenticate`: Verify JWT token (placeholder implementation)
- `authorize`: Check user roles
- `authorizeOwnerOrAdmin`: Allow resource owner or admin access
- `adminOnly`: Admin-only routes
- `customerOnly`: Customer-only routes

## Key Differences

### Customer Service
- Restricted to customer role operations
- Cannot modify role, isActive, or verification status
- Focused on profile management and ecommerce features
- Address and wishlist management

### Admin Service
- Full user management capabilities
- User statistics and analytics
- Bulk operations support
- User verification and status management
- Advanced search and filtering

## Usage Examples

### Customer Registration
```javascript
POST /api/v1/customer/register
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```

### Admin User Management
```javascript
GET /api/v1/admin/users?role=customer&isActive=true&page=1&limit=10
```

### Add Customer Address
```javascript
POST /api/v1/customer/profile/:id/addresses
{
  "street": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "country": "US",
  "isDefault": true
}
```

This structure provides clear separation between customer-facing and admin functionality while maintaining code reusability through shared models and utilities.