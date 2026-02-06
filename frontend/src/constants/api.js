// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    REGISTER: '/user/register',
    LOGIN: '/user/login',
    LOGOUT: '/users/logout',
    ME: '/users/me',
    FORGOT_PASSWORD: '/users/forgot-password',
    RESET_PASSWORD: '/users/reset-password',
  },
  
  // User endpoints
  USER: {
    PROFILE: (id) => `/users/profile/${id}`,
    UPDATE_PROFILE: (id) => `/users/profile/${id}`,
    ADDRESSES: (id) => `/users/profile/${id}/addresses`,
    ADDRESS: (id, addressId) => `/users/profile/${id}/addresses/${addressId}`,
    SET_DEFAULT_ADDRESS: (id, addressId) => `/users/profile/${id}/addresses/${addressId}/default`,
  },
  
  // Product endpoints
  PRODUCTS: {
    LIST: '/products',
    DETAIL: (id) => `/products/${id}`,
    CREATE: '/products',
    UPDATE: (id) => `/products/${id}`,
    DELETE: (id) => `/products/${id}`,
  }
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};