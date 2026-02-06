import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore.js';
import authService from '../services/authService.js';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login, logout, setUser, user, isAuthenticated } = useAuthStore();

  // Register user
  const register = async (userData) => {
    setIsLoading(true);
    try {
      const response = await authService.register(userData);
      
      if (response.success) {
        toast.success(response.message || 'Registration successful!');
        
        // If registration includes auto-login
        if (response.data?.token && response.data?.user) {
          login(response.data.user, response.data.token);
          navigate('/dashboard');
        } else {
          navigate('/login');
        }
      }
      
      return response;
    } catch (error) {
      toast.error(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Login user
  const loginUser = async (credentials) => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      
      if (response.success && response.data?.token && response.data?.user) {
        login(response.data.user, response.data.token);
        toast.success(response.message || 'Login successful!');
        navigate('/dashboard');
      }
      
      return response;
    } catch (error) {
      toast.error(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout user
  const logoutUser = async () => {
    setIsLoading(true);
    try {
      await authService.logout();
      logout();
      toast.success('Logged out successfully!');
      navigate('/login');
    } catch (error) {
      // Even if API call fails, logout locally
      logout();
      navigate('/login');
    } finally {
      setIsLoading(false);
    }
  };

  // Get current user
  const getCurrentUser = async () => {
    setIsLoading(true);
    try {
      const response = await authService.getCurrentUser();
      
      if (response.success && response.data?.user) {
        setUser(response.data.user);
      }
      
      return response;
    } catch (error) {
      console.error('Failed to get current user:', error);
      // If token is invalid, logout
      if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        logout();
        navigate('/login');
      }
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Forgot password
  const forgotPassword = async (email) => {
    setIsLoading(true);
    try {
      const response = await authService.forgotPassword(email);
      
      if (response.success) {
        toast.success(response.message || 'OTP sent to your email!');
      }
      
      return response;
    } catch (error) {
      toast.error(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Reset password
  const resetPassword = async (resetData) => {
    setIsLoading(true);
    try {
      const response = await authService.resetPassword(resetData);
      
      if (response.success) {
        toast.success(response.message || 'Password reset successful!');
        navigate('/login');
      }
      
      return response;
    } catch (error) {
      toast.error(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    // State
    user,
    isAuthenticated,
    isLoading,
    
    // Actions
    register,
    loginUser,
    logoutUser,
    getCurrentUser,
    forgotPassword,
    resetPassword,
  };
};