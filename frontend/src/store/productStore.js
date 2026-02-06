import { create } from 'zustand';

const useProductStore = create((set, get) => ({
  // State
  products: [],
  currentProduct: null,
  isLoading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    limit: 10,
    totalCount: 0,
    hasNextPage: false,
    hasPrevPage: false,
  },
  filters: {
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },

  // Actions
  setProducts: (products) => set({ products }),
  
  setCurrentProduct: (product) => set({ currentProduct: product }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  setPagination: (pagination) => set({ pagination }),
  
  setFilters: (filters) => set((state) => ({ 
    filters: { ...state.filters, ...filters } 
  })),

  // Add product to list
  addProduct: (product) => set((state) => ({
    products: [product, ...state.products]
  })),

  // Update product in list
  updateProduct: (productId, updatedData) => set((state) => ({
    products: state.products.map(product => 
      product._id === productId 
        ? { ...product, ...updatedData }
        : product
    ),
    currentProduct: state.currentProduct?._id === productId 
      ? { ...state.currentProduct, ...updatedData }
      : state.currentProduct
  })),

  // Remove product from list
  removeProduct: (productId) => set((state) => ({
    products: state.products.filter(product => product._id !== productId),
    currentProduct: state.currentProduct?._id === productId 
      ? null 
      : state.currentProduct
  })),

  // Clear all products
  clearProducts: () => set({ 
    products: [], 
    currentProduct: null,
    pagination: {
      currentPage: 1,
      totalPages: 1,
      limit: 10,
      totalCount: 0,
      hasNextPage: false,
      hasPrevPage: false,
    }
  }),

  // Reset filters
  resetFilters: () => set({
    filters: {
      search: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    }
  }),

  // Clear error
  clearError: () => set({ error: null }),
}));

export default useProductStore;