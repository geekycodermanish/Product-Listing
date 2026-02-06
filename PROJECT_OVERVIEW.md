# Product Listing Application - Full Stack Project

A modern full-stack web application for product management with user authentication, built with Node.js/Express backend and React frontend.

## 🏗️ Architecture Overview

```
Product-Listing/
├── backend/                    # Node.js/Express API Server
│   ├── src/app/
│   │   ├── config/            # Database & app configuration
│   │   ├── controllers/       # API route handlers
│   │   ├── middleware/        # Express middleware
│   │   ├── models/            # MongoDB/Mongoose models
│   │   ├── routes/            # API route definitions
│   │   ├── services/          # Business logic layer
│   │   └── utils/             # Utility functions
│   └── uploads/               # File upload storage
└── frontend/                  # React SPA Client
    ├── src/
    │   ├── components/        # Reusable UI components
    │   ├── pages/             # Page components
    │   ├── services/          # API service layer
    │   ├── store/             # State management (Zustand)
    │   ├── utils/             # Utility functions
    │   └── constants/         # App constants
    └── public/                # Static assets
```

## 🚀 Technology Stack

### Backend (Node.js/Express)
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **Zod** - Schema validation
- **Nodemailer** - Email service
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logging
- **Pino** - Structured logging

### Frontend (React)
- **React 19** - UI library with latest features
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Axios** - HTTP client
- **TanStack Query** - Server state management
- **Lucide React** - Icon library
- **React Hot Toast** - Notifications

## 🎯 Key Features

### Authentication & Authorization
- ✅ User registration with validation
- ✅ Secure login/logout with JWT
- ✅ Password hashing with bcrypt
- ✅ Protected routes and middleware
- ✅ Persistent sessions
- ✅ Password reset with OTP (backend ready)

### Product Management
- ✅ CRUD operations for products
- ✅ Image upload with validation
- ✅ Pagination for product listings
- ✅ Search functionality
- ✅ Soft delete system
- ✅ Product restoration
- ✅ Rating system

### User Experience
- ✅ Responsive design for all devices
- ✅ Modern, clean UI with Tailwind CSS
- ✅ Loading states and error handling
- ✅ Toast notifications
- ✅ Form validation with helpful messages
- ✅ Image preview for uploads
- ✅ Smooth animations and transitions

### Technical Features
- ✅ RESTful API design
- ✅ Proper error handling
- ✅ Input validation and sanitization
- ✅ File upload with size/type restrictions
- ✅ Rate limiting for API endpoints
- ✅ CORS configuration
- ✅ Security headers with Helmet
- ✅ Structured logging
- ✅ Environment-based configuration

## 📊 API Endpoints

### Authentication (`/api/v1/user/`)
```
POST   /register              # User registration
POST   /login                 # User login
POST   /logout                # User logout
GET    /me                    # Get current user
POST   /forgot-password       # Request password reset
POST   /reset-password        # Reset password with OTP
GET    /profile/:id           # Get user profile
PUT    /profile/:id           # Update user profile
```

### Products (`/api/v1/products/`)
```
GET    /                      # Get all products (paginated)
POST   /                      # Create new product
GET    /:id                   # Get single product
PUT    /:id                   # Update product
DELETE /:id                   # Soft delete product
GET    /deleted/all           # Get deleted products
PATCH  /:id/restore           # Restore deleted product
DELETE /:id/permanent         # Permanently delete product
```

### Address Management (`/api/v1/user/profile/:id/addresses/`)
```
GET    /                      # Get all addresses
POST   /                      # Create new address
PUT    /:addressId            # Update address
DELETE /:addressId            # Delete address
PATCH  /:addressId/default    # Set default address
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Configure your .env file
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Configure your .env file
npm run dev
```

### Environment Configuration

#### Backend (.env)
```env
PORT=3000
NODE_ENV=development
MONGODB_URL=mongodb://localhost:27017/product-listing
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your-super-secret-jwt-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
VITE_APP_NAME=ProductHub
```

## 🚦 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Product-Listing
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your configuration
   npm run dev
   ```

3. **Setup Frontend** (in new terminal)
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Edit .env with your configuration
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

## 📱 Application Flow

### User Journey
1. **Landing Page** - View featured products and app overview
2. **Registration** - Create new account with validation
3. **Login** - Authenticate with email/password
4. **Product Browsing** - View all products with search/pagination
5. **Product Management** - Create, edit, delete products (authenticated users)
6. **Profile Management** - Update user profile and addresses

### Technical Flow
1. **Frontend** makes API requests to backend
2. **Backend** validates requests and authenticates users
3. **Database** operations through Mongoose ODM
4. **File uploads** stored in backend uploads directory
5. **State management** handled by Zustand stores
6. **UI updates** with loading states and error handling

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcrypt with salt rounds
- **Input Validation** - Zod schemas on both ends
- **File Upload Security** - Type and size restrictions
- **Rate Limiting** - Prevent API abuse
- **CORS Configuration** - Controlled cross-origin access
- **Security Headers** - Helmet middleware
- **SQL Injection Prevention** - MongoDB/Mongoose protection
- **XSS Prevention** - Input sanitization

## 📈 Performance Optimizations

- **Pagination** - Efficient data loading
- **Image Optimization** - Size and format restrictions
- **Code Splitting** - React Router lazy loading
- **State Management** - Efficient Zustand stores
- **Caching** - Browser and API response caching
- **Compression** - Gzip compression enabled
- **Bundle Optimization** - Vite build optimizations

## 🧪 Testing & Development

### Backend Testing
```bash
cd backend
npm test  # Run tests (when implemented)
npm run dev  # Development server with hot reload
```

### Frontend Testing
```bash
cd frontend
npm run lint  # ESLint checking
npm run build  # Production build
npm run preview  # Preview production build
```

## 🚀 Deployment Ready

### Backend Deployment
- Environment variables configured
- Production logging with Pino
- Error handling middleware
- Security headers configured
- CORS properly set up

### Frontend Deployment
- Optimized production build
- Environment variable support
- Static asset optimization
- Modern browser support

## 🎯 Future Enhancements

### Planned Features
- [ ] Advanced search and filtering
- [ ] Product categories and tags
- [ ] Shopping cart functionality
- [ ] Order management system
- [ ] Payment integration
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Social media integration

### Technical Improvements
- [ ] Unit and integration tests
- [ ] API documentation with Swagger
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Performance monitoring
- [ ] Error tracking (Sentry)
- [ ] Database indexing optimization
- [ ] CDN for image delivery
- [ ] Redis caching layer
- [ ] WebSocket real-time features

## 📚 Documentation

- **Backend README** - Detailed backend setup and API docs
- **Frontend README** - Frontend architecture and component docs
- **API Examples** - Complete API testing examples
- **Environment Setup** - Step-by-step configuration guide

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ using modern web technologies**