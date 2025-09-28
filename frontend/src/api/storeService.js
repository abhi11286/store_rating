import api from './api';

const storeService = {
  // Get all stores with optional query parameters
  getStores: async (params = {}) => {
    try {
      const response = await api.get('/stores', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching stores:', error);
      throw error;
    }
  },

  // Get a single store by ID
  getStoreById: async (id) => {
    try {
      const response = await api.get(`/stores/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching store with ID ${id}:`, error);
      throw error;
    }
  },

  // Create a new store
  createStore: async (storeData) => {
    try {
      const response = await api.post('/stores', storeData);
      return response.data;
    } catch (error) {
      console.error('Error creating store:', error);
      throw error;
    }
  },

  // Update a store
  updateStore: async (id, storeData) => {
    try {
      const response = await api.put(`/stores/${id}`, storeData);
      return response.data;
    } catch (error) {
      console.error(`Error updating store with ID ${id}:`, error);
      throw error;
    }
  },

  // Delete a store
  deleteStore: async (id) => {
    try {
      const response = await api.delete(`/stores/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting store with ID ${id}:`, error);
      throw error;
    }
  },

  // Get reviews for a store
  getStoreReviews: async (storeId) => {
    try {
      const response = await api.get(`/stores/${storeId}/reviews`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching reviews for store ${storeId}:`, error);
      throw error;
    }
  },

  // Add a review to a store
  addStoreReview: async (storeId, reviewData) => {
    try {
      const response = await api.post(`/stores/${storeId}/reviews`, reviewData);
      return response.data;
    } catch (error) {
      console.error(`Error adding review to store ${storeId}:`, error);
      throw error;
    }
  },

  // Search stores by name, category, or location
  searchStores: async (query) => {
    try {
      const response = await api.get('/stores/search', { params: { q: query } });
      return response.data;
    } catch (error) {
      console.error('Error searching stores:', error);
      throw error;
    }
  },
};

export default storeService;
