# Product Listing Application

A modern full-stack e-commerce application with React frontend and Node.js backend, featuring user authentication, product management, and responsive design.

## 🎉 Features

### Frontend Features
✅ **Modern React 19** with Vite for fast development  
✅ **Tailwind CSS** for beautiful, responsive UI  
✅ **User Authentication** - Registration, login, logout  
✅ **Product Management** - Browse  
✅ **Responsive Design** - Works on all devices  
✅ **State Management** with Zustand  
✅ **Form Validation** with React Hook Form + Zod  
✅ **Toast Notifications** for user feedback  

### Backend Features
✅ **RESTful API** with Express.js  
✅ **MongoDB** with Mongoose ODM  
✅ **JWT Authentication** with secure token handling  
✅ **File Upload** support for product images  
✅ **Input Validation** with Zod schemas  
✅ **Rate Limiting** and security middleware  
✅ **CORS** configuration for cross-origin requests  
✅ **Error Handling** with custom middleware  

## 📦 Project Structure

```
Product-Listing/
├── frontend/                    # React + Vite frontend
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── auth/          # Authentication components
│   │   │   ├── layout/        # Layout components
│   │   │   ├── products/      # Product components
│   │   │   └── ui/            # UI components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── store/             # Zustand stores
│   │   ├── utils/             # Utility functions
│   │   └── constants/         # App constants
│   ├── public/                # Static assets
│   ├── .env                   # Environment variables
│   ├── .env.example           # Environment template
│   └── package.json           # Dependencies and scripts
├── backend/                    # Node.js + Express backend
│   ├── src/
│   │   ├── app/
│   │   │   ├── config/        # Configuration files
│   │   │   ├── controllers/   # Route controllers
│   │   │   ├── middleware/    # Express middleware
│   │   │   ├── models/        # Mongoose models
│   │   │   ├── routes/        # API routes
│   │   │   ├── services/      # Business logic
│   │   │   └── utils/         # Utility functions
│   │   └── server.js          # Main server file
│   ├── uploads/               # File upload directory
│   ├── .env                   # Environment variables
│   ├── .env.example           # Environment template
│   └── package.json           # Dependencies and scripts
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   NODE_ENV=development
   PORT=8090
   MONGODB_URL=your_mongodb_connection_string
   FRONTEND_URL=http://localhost:5173
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRES_IN=7d
   ```

5. **Start development server:**
   ```bash
   npm run dev
   ```

   The backend will be available at `http://localhost:8090`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   VITE_API_BASE_URL=http://localhost:8090/api/v1
   VITE_APP_NAME=ProductStore
   VITE_APP_VERSION=1.0.0
   ```

5. **Start development server:**
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173` (or next available port)

## 🔧 Available Scripts

### Backend Scripts
| Command | Description |
|---------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server with hot reload |
| `npm run dev:watch` | Start development server with file watching |
| `npm test` | Run tests (placeholder) |

### Frontend Scripts
| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🔐 Environment Variables

### Backend Environment Variables
- `NODE_ENV`: Environment (development/production)
- `PORT`: Server port (default: 8090)
- `MONGODB_URL`: MongoDB connection string
- `FRONTEND_URL`: Frontend URL for CORS
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRES_IN`: JWT token expiration time

### Frontend Environment Variables
- `VITE_API_BASE_URL`: Backend API base URL
- `VITE_APP_NAME`: Application name
- `VITE_APP_VERSION`: Application version

## 🛠️ Technologies Used

### Frontend Stack
- **React 19** - Latest React with modern features
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **React Router DOM** - Client-side routing
- **React Hook Form** - Form handling with validation
- **Zod** - Schema validation
- **Axios** - HTTP client with interceptors
- **Lucide React** - Beautiful icon library
- **React Hot Toast** - Toast notifications

### Backend Stack
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload middleware
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **Pino** - Structured logging
- **Zod** - Schema validation
- **Express Rate Limit** - Rate limiting middleware

## 🔄 API Endpoints

### Authentication Routes (`/api/v1/users/`)
- `POST /register` - User registration
- `POST /login` - User login
- `POST /logout` - User logout
- `GET /me` - Get current user
- `POST /forgot-password` - Request password reset
- `POST /reset-password` - Reset password with OTP

### User Profile Routes (`/api/v1/users/profile/`)
- `GET /profile/:id` - Get user profile
- `PUT /profile/:id` - Update user profile
- `GET /profile/:id/addresses` - Get user addresses
- `POST /profile/:id/addresses` - Add new address
- `PUT /profile/:id/addresses/:addressId` - Update address
- `DELETE /profile/:id/addresses/:addressId` - Delete address

### Product Routes (`/api/v1/products/`)
- `GET /` - Get all products (with pagination)
- `GET /:id` - Get single product
- `POST /` - Create new product (with image upload)
- `PUT /:id` - Update product
- `DELETE /:id` - Soft delete product

## 🎯 Key Features

### User Authentication
- Secure user registration and login
- JWT token-based authentication
- Password hashing with bcrypt
- Protected routes and middleware
- Automatic token refresh

### Product Management
- Product listing with pagination
- Search and filter functionality
- Product detail views
- Image upload and serving
- Responsive product grid

### User Interface
- Modern, responsive design
- Loading states and error handling
- Toast notifications
- Mobile-first approach
- Accessible components

## 🚨 Important Notes

- **CORS Configuration**: Backend is configured to allow requests from the frontend
- **File Uploads**: Product images are stored in `backend/uploads/products/`
- **Database**: Uses MongoDB with Mongoose for data modeling
- **Authentication**: JWT tokens are stored in localStorage
- **Environment**: Make sure both servers are running for full functionality

## 🎯 Development Workflow

1. **Start Backend**: `cd backend && npm run dev`
2. **Start Frontend**: `cd frontend && npm run dev`
3. **Access Application**: Open `http://localhost:5173` in your browser
4. **API Testing**: Backend API available at `http://localhost:8090`

## 📱 Application Pages

### Public Pages
- **Home** (`/`) - Landing page with featured products
- **Products** (`/products`) - Product listing with search/filter
- **Product Detail** (`/products/:id`) - Individual product view
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - User registration

### Protected Pages (Require Authentication)
- **Dashboard** (`/dashboard`) - User dashboard with stats
- **Profile** (`/profile`) - User profile management

## 🔧 Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in environment
2. Configure production MongoDB URL
3. Set secure JWT secret
4. Use process manager like PM2

### Frontend Deployment
1. Run `npm run build` to create production build
2. Serve the `dist` folder using a web server
3. Configure environment variables for production API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**Happy coding! 🎉**