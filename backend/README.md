# Backend - JavaScript

This backend is built with **JavaScript** using Node.js, Express, and MongoDB.

## 🎉 Features

✅ **Pure JavaScript implementation**  
✅ **Express.js REST API**  
✅ **MongoDB with Mongoose**  
✅ **JWT Authentication**  
✅ **Password hashing with bcrypt**  
✅ **Email service with Nodemailer**  
✅ **Input validation with Zod**  
✅ **Rate limiting and security**  
✅ **Error handling middleware**

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start
```

## 📦 Directory Structure

```
backend/
├── src/
│   ├── app/
│   │   ├── config/        # Configuration files
│   │   ├── constants/     # Application constants  
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Express middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   └── utils/         # Utility functions
│   └── server.js          # Main server file
├── .env                   # Environment variables
├── .env.example           # Environment variables template
└── package.json           # Dependencies and scripts
```

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server with hot reload |
| `npm start` | Start production server |
| `npm test` | Run tests (placeholder) |

## 🛠️ Technologies

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Nodemailer** - Email service
- **Zod** - Schema validation
- **Helmet** - Security headers
- **Morgan** - HTTP logging
- **Pino** - Structured logging
- **CORS** - Cross-origin resource sharing
- **Express Rate Limit** - Rate limiting

## 🔄 API Endpoints

### Customer Routes (`/api/v1/user/`)
- `POST /register` - Customer registration
- `POST /login` - Customer login
- `POST /logout` - Customer logout
- `GET /me` - Get current user
- `GET /profile/:id` - Get customer profile
- `PUT /profile/:id` - Update customer profile
- `POST /forgot-password` - Request password reset OTP
- `POST /reset-password` - Reset password with OTP
- `GET /profile/:id/addresses` - Get all addresses
- `POST /profile/:id/addresses` - Add new address
- `PUT /profile/:id/addresses/:addressId` - Update address
- `DELETE /profile/:id/addresses/:addressId` - Delete address
- `PATCH /profile/:id/addresses/:addressId/default` - Set default address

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

## 🔐 Environment Variables

Create a `.env` file in the backend directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URL=mongodb://localhost:27017/your-database

# Frontend
FRONTEND_URL=http://localhost:5173

# JWT
JWT_SECRET=your-super-secret-jwt-key

# Email (Optional - for OTP functionality)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
APP_NAME=Your App Name
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test
```

## 🚨 Important Notes

- All routes use JSON for request/response
- Authentication uses JWT tokens
- Passwords are hashed with bcrypt
- Input validation on all routes
- Rate limiting enabled on API routes
- CORS configured for frontend
- Error handling with custom middleware

## 🎯 Next Steps

1. Start development: `npm run dev`
2. Test your API endpoints
3. Configure environment variables
4. Set up MongoDB connection

**Happy coding with JavaScript! 🎉**