import axios from 'axios';

// Auto-detect environment and protocol
const isProduction = window.location.hostname !== 'localhost';
const protocol = window.location.protocol;
// const API_BASE_URL =  'http://localhost:5001/api'
const API_BASE_URL =  'https://test.buyflashnow.com/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token if available
api.interceptors.request.use(
  (config) => {
    // Check for auth token in localStorage or sessionStorage
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth data and redirect to login
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      console.warn('Unauthorized request - clearing auth data');
      // You might want to redirect to login page here
      // window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  login: async (email, password) => {
    console.log('authService.login called with:', email);
    const response = await api.post('/auth/login', { email, password });
    console.log('API response received:', response.data);
    
    // Store auth token if provided in response
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
      console.log('✅ Token stored in localStorage:', response.data.token.substring(0, 20) + '...');
      
      // Verify storage worked
      const verified = localStorage.getItem('authToken');
      console.log('✅ Token verification:', verified ? 'SUCCESS' : 'FAILED');
    } else {
      console.warn('❌ No token in response data:', Object.keys(response.data));
    }
    
    return response.data;
  },
  
  logout: async () => {
    try {
      const response = await api.post('/auth/logout');
      // Clear stored auth data
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      return response.data;
    } catch (error) {
      // Clear auth data even if logout request fails
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      throw error;
    }
  },
  
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  }
};

// Deal Services
export const dealService = {
  createDeal: async (dealData) => {
    const response = await api.post('/deals', dealData);
    return response.data;
  },
  
  getAllDeals: async () => {
    const response = await api.get('/deals');
    return response.data;
  },
  
  updateDeal: async (id, data) => {
    const response = await api.put(`/deals/${id}`, data);
    return response.data;
  },
  
  deleteDeal: async (id) => {
    const response = await api.delete(`/deals/${id}`);
    return response.data;
  }
};

// Flash Order Services
export const flashOrderService = {
  createFlashOrder: async (orderData) => {
    const response = await api.post('/flash-orders', orderData);
    return response.data;
  },
  
  getAllFlashOrders: async () => {
    const response = await api.get('/flash-orders');
    return response.data;
  },
  
  updateFlashOrder: async (id, data) => {
    const response = await api.put(`/flash-orders/${id}`, data);
    return response.data;
  },
  
  deleteFlashOrder: async (id) => {
    const response = await api.delete(`/flash-orders/${id}`);
    return response.data;
  }
};

// Test Service for debugging CORS and connection issues
export const testService = {
  testCORS: async () => {
    console.log('🧪 Testing CORS connection to:', API_BASE_URL);
    try {
      const response = await api.get('/test');
      console.log('✅ CORS test successful:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ CORS test failed:', error.response?.data || error.message);
      console.error('Full error:', error);
      throw error;
    }
  },
  
  testHealth: async () => {
    console.log('🏥 Testing health endpoint');
    try {
      // Test the root endpoint without /api prefix
      const healthResponse = await fetch(API_BASE_URL.replace('/api', ''));
      const healthData = await healthResponse.json();
      console.log('✅ Health check successful:', healthData);
      return healthData;
    } catch (error) {
      console.error('❌ Health check failed:', error.message);
      throw error;
    }
  }
};

export default api;
