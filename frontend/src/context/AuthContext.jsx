import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Check if we have a stored token
      const token = localStorage.getItem('authToken');
      console.log('Checking auth status, token:', token ? 'Present' : 'Missing');
      
      if (token) {
        const response = await authService.getProfile();
        setAdmin(response.admin || response);
        console.log('Auth status check successful:', response);
      } else {
        setAdmin(null);
        console.log('No token found, user not authenticated');
      }
    } catch (error) {
      console.error('Auth status check failed:', error);
      // Clear invalid token
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      console.log('Attempting login for:', email);
      const response = await authService.login(email, password);
      console.log('Login response:', response);
      
      // Check if token was stored by authService
      const storedToken = localStorage.getItem('authToken');
      console.log('Token after authService.login:', storedToken ? 'Stored' : 'Not found');
      
      // Set admin data
      setAdmin(response.admin || response.user || response);
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      // Clear all auth data
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      setAdmin(null);
      console.log('Logout successful, auth data cleared');
    } catch (error) {
      console.error('Logout error:', error);
      // Clear auth data even if logout request fails
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      setAdmin(null);
    }
  };

  const value = {
    admin,
    loading,
    login,
    logout,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
