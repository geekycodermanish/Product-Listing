import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import useProductStore from '../store/productStore.js';
import productService from '../services/productService.js';

export const useProducts = () => {
  const {
    products,
    currentProduct,
    isLoading,
    error,
    pagination,
    filters,
    setProducts,
    setCurrentProduct,
    setLoading,
    setError,
    setPagination,
    setFilters,
    addProduct,
    updateProduct,
    removeProduct,
    clearProducts,
    clearError,
  } = useProductStore();

  // Fetch products
  const fetchProducts = async (params = {}) => {
    setLoading(true);
    clearError();
    
    try {
      const queryParams = {
        page: pagination.currentPage,
        limit: pagination.limit,
        ...filters,
        ...params,
      };

      const response = await productService.getProducts(queryParams);
      
      if (response.success) {
        setProducts(response.data.data || []);
        setPagination(response.data.pagination || {});
      }
      
      return response;
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Fetch single product
  const fetchProduct = async (productId) => {
    setLoading(true);
    clearError();
    
    try {
      const response = await productService.getProduct(productId);
      
      if (response.success && response.data?.product) {
        setCurrentProduct(response.data.product);
      }
      
      return response;
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Create product
  const createProduct = async (productData) => {
    setLoading(true);
    clearError();
    
    try {
      const response = await productService.createProduct(productData);
      
      if (response.success && response.data?.product) {
        addProduct(response.data.product);
        toast.success(response.message || 'Product created successfully!');
      }
      
      return response;
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Update product
  const updateProductData = async (productId, productData) => {
    setLoading(true);
    clearError();
    
    try {
      const response = await productService.updateProduct(productId, productData);
      
      if (response.success && response.data?.product) {
        updateProduct(productId, response.data.product);
        toast.success(response.message || 'Product updated successfully!');
      }
      
      return response;
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Delete product
  const deleteProduct = async (productId) => {
    setLoading(true);
    clearError();
    
    try {
      const response = await productService.deleteProduct(productId);
      
      if (response.success) {
        removeProduct(productId);
        toast.success(response.message || 'Product deleted successfully!');
      }
      
      return response;
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Search products
  const searchProducts = async (query) => {
    setFilters({ search: query });
    return await fetchProducts({ search: query, page: 1 });
  };

  // Change page
  const changePage = async (page) => {
    setPagination({ ...pagination, currentPage: page });
    return await fetchProducts({ page });
  };

  // Change filters
  const changeFilters = async (newFilters) => {
    setFilters(newFilters);
    return await fetchProducts({ ...newFilters, page: 1 });
  };

  return {
    // State
    products,
    currentProduct,
    isLoading,
    error,
    pagination,
    filters,
    
    // Actions
    fetchProducts,
    fetchProduct,
    createProduct,
    updateProduct: updateProductData,
    deleteProduct,
    searchProducts,
    changePage,
    changeFilters,
    clearProducts,
    clearError,
  };
};