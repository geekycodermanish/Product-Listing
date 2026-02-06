import api from '../utils/axios.js';
import { API_ENDPOINTS } from '../constants/api.js';

class ProductService {
  // Get all products with pagination
  async getProducts(params = {}) {
    try {
      const { page = 1, limit = 10, search, sortBy, sortOrder } = params;
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(search && { search }),
        ...(sortBy && { sortBy }),
        ...(sortOrder && { sortOrder }),
      });

      const response = await api.get(`${API_ENDPOINTS.PRODUCTS.LIST}?${queryParams}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Get single product
  async getProduct(productId) {
    try {
      const response = await api.get(API_ENDPOINTS.PRODUCTS.DETAIL(productId));
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Create new product (with image upload)
  async createProduct(productData) {
    try {
      const formData = new FormData();
      
      // Append text fields
      Object.keys(productData).forEach(key => {
        if (key !== 'image' && productData[key] !== undefined) {
          formData.append(key, productData[key]);
        }
      });

      // Append image file
      if (productData.image) {
        formData.append('image', productData.image);
      }

      const response = await api.post(API_ENDPOINTS.PRODUCTS.CREATE, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update product (with optional image upload)
  async updateProduct(productId, productData) {
    try {
      const formData = new FormData();
      
      // Append text fields
      Object.keys(productData).forEach(key => {
        if (key !== 'image' && productData[key] !== undefined) {
          formData.append(key, productData[key]);
        }
      });

      // Append image file if provided
      if (productData.image) {
        formData.append('image', productData.image);
      }

      const response = await api.put(API_ENDPOINTS.PRODUCTS.UPDATE(productId), formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Delete product (soft delete)
  async deleteProduct(productId) {
    try {
      const response = await api.delete(API_ENDPOINTS.PRODUCTS.DELETE(productId));
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Search products
  async searchProducts(query, params = {}) {
    try {
      const searchParams = {
        search: query,
        ...params
      };
      return await this.getProducts(searchParams);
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

export default new ProductService();