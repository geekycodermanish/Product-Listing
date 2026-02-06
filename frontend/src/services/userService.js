import api from '../utils/axios.js';
import { API_ENDPOINTS } from '../constants/api.js';

class UserService {
  // Get user profile
  async getProfile(userId) {
    try {
      const response = await api.get(API_ENDPOINTS.USER.PROFILE(userId));
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update user profile
  async updateProfile(userId, userData) {
    try {
      const response = await api.put(API_ENDPOINTS.USER.UPDATE_PROFILE(userId), userData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get user addresses
  async getAddresses(userId) {
    try {
      const response = await api.get(API_ENDPOINTS.USER.ADDRESSES(userId));
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Add new address
  async addAddress(userId, addressData) {
    try {
      const response = await api.post(API_ENDPOINTS.USER.ADDRESSES(userId), addressData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update address
  async updateAddress(userId, addressId, addressData) {
    try {
      const response = await api.put(API_ENDPOINTS.USER.ADDRESS(userId, addressId), addressData);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Delete address
  async deleteAddress(userId, addressId) {
    try {
      const response = await api.delete(API_ENDPOINTS.USER.ADDRESS(userId, addressId));
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Set default address
  async setDefaultAddress(userId, addressId) {
    try {
      const response = await api.patch(API_ENDPOINTS.USER.SET_DEFAULT_ADDRESS(userId, addressId));
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Handle API errors
  handleError(error) {
    const message = error.response?.data?.message || error.message || 'An error occurred';
    return new Error(message);
  }
}

export default new UserService();