# Frontend - React + Vite

This is the frontend application built with React, Vite, and modern web technologies.

## 🎉 Features

✅ **React 19** - Latest React with modern features  
✅ **Vite** - Fast build tool and dev server  
✅ **Tailwind CSS** - Utility-first CSS framework  
✅ **Zustand** - Lightweight state management  
✅ **React Router** - Client-side routing  
✅ **React Hook Form** - Form handling with validation  
✅ **Zod** - Schema validation  
✅ **Axios** - HTTP client with interceptors  
✅ **Lucide React** - Beautiful icons  
✅ **React Hot Toast** - Toast notifications  
✅ **Responsive Design** - Mobile-first approach  

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── auth/          # Authentication components
│   │   ├── layout/        # Layout components
│   │   ├── products/      # Product-related components
│   │   └── ui/            # UI components (Button, Input, etc.)
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Page components
│   ├── services/          # API service classes
│   ├── store/             # Zustand stores
│   ├── utils/             # Utility functions
│   ├── constants/         # App constants
│   ├── App.jsx            # Main App component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles
├── .env                   # Environment variables
├── .env.example           # Environment variables template
├── package.json           # Dependencies and scripts
└── vite.config.js         # Vite configuration
```

## 🛠️ Technologies

- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - CSS framework
- **Zustand** - State management
- **React Router DOM** - Routing
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🎯 Key Features

### Authentication
- User registration and login
- JWT token management
- Protected routes
- Automatic token refresh
- Logout functionality

### Product Management
- Product listing with pagination
- Product search and filtering
- Product detail view
- Responsive product grid
- Image handling

### State Management
- Zustand for global state
- Persistent auth state
- Product state management
- Error handling

### UI/UX
- Responsive design
- Loading states
- Error handling
- Toast notifications
- Modern UI components

## 🔐 Environment Variables

Create a `.env` file in the frontend directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api/v1

# App Configuration
VITE_APP_NAME=ProductStore
VITE_APP_VERSION=1.0.0
```

## 📱 Pages

### Public Pages
- **Home** (`/`) - Landing page with featured products
- **Products** (`/products`) - Product listing with search/filter
- **Product Detail** (`/products/:id`) - Individual product page
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - User registration

### Protected Pages
- **Dashboard** (`/dashboard`) - User dashboard
- **Profile** (`/profile`) - User profile management (TODO)

## 🎨 Components

### UI Components
- `Button` - Reusable button with variants
- `Input` - Form input with validation
- `Card` - Content container
- `Modal` - Modal dialog

### Layout Components
- `Header` - Navigation header
- `Footer` - Site footer
- `Layout` - Main layout wrapper

### Feature Components
- `ProductCard` - Product display card
- `ProductGrid` - Product listing grid
- `ProductFilters` - Search and filter controls
- `LoginForm` - Authentication form
- `RegisterForm` - Registration form

## 🔄 API Integration

The frontend integrates with the backend API using:

- **Auth Service** - User authentication
- **Product Service** - Product operations
- **User Service** - User profile management
- **Axios Interceptors** - Request/response handling
- **Error Handling** - Centralized error management

## 🚨 Important Notes

- All API calls use JWT authentication
- Images are served from backend uploads directory
- State is persisted in localStorage
- Responsive design works on all screen sizes
- Error handling with user-friendly messages

## 🎯 Next Steps

1. Start development: `npm run dev`
2. Configure environment variables
3. Ensure backend is running
4. Test authentication flow
5. Add more features as needed

**Happy coding with React! 🎉**