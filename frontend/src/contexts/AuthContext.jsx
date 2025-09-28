import React, { createContext, useState, useEffect, useContext } from 'react';
import { authStorage } from '../utils/storage';
import authService from '../api/authService';

// Create the authentication context
const AuthContext = createContext();

// Custom hook to use the auth context
export const useAuth = () => {
  return useContext(AuthContext);
};

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = authStorage.getToken();
        
        if (token) {
          // If token exists, fetch user data
          const user = authStorage.getUser();
          setCurrentUser(user);
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
        setError('Failed to initialize authentication');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login function
  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await authService.login(email, password);
      const { token, user } = response;
      
      // Store token and user data
      authStorage.setToken(token);
      authStorage.setUser(user);
      
      // Update state
      setCurrentUser(user);
      setError(null);
      
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Register function
  const register = async (userData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await authService.register(userData);
      const { token, user } = response;
      
      // Store token and user data
      authStorage.setToken(token);
      authStorage.setUser(user);
      
      // Update state
      setCurrentUser(user);
      setError(null);
      
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    // Clear auth data
    authStorage.clearAuth();
    
    // Update state
    setCurrentUser(null);
    setError(null);
    
    // Redirect to login page
    window.location.href = '/login';
  };

  // Update user profile
  const updateProfile = async (userData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const updatedUser = await authService.updateProfile(userData);
      
      // Update stored user data
      authStorage.setUser(updatedUser);
      
      // Update state
      setCurrentUser(updatedUser);
      setError(null);
      
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to update profile. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Change password
  const changePassword = async (currentPassword, newPassword) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await authService.changePassword(currentPassword, newPassword);
      setError(null);
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to change password. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Forgot password
  const forgotPassword = async (email) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await authService.forgotPassword(email);
      setError(null);
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to process forgot password request. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Reset password
  const resetPassword = async (token, newPassword) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await authService.resetPassword(token, newPassword);
      setError(null);
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to reset password. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return !!currentUser;
  };

  // Check if user has a specific role
  const hasRole = (role) => {
    return currentUser?.roles?.includes(role) || false;
  };

  // Check if user has any of the specified roles
  const hasAnyRole = (roles) => {
    if (!Array.isArray(roles) || !currentUser?.roles) return false;
    return currentUser.roles.some(role => roles.includes(role));
  };

  // Check if user is the owner of a resource
  const isOwner = (resourceOwnerId) => {
    return currentUser?.id === resourceOwnerId;
  };

  // Context value
  const value = {
    currentUser,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    isAuthenticated,
    hasRole,
    hasAnyRole,
    isOwner,
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
      {isLoading && <div className="flex items-center justify-center min-h-screen">Loading...</div>}
    </AuthContext.Provider>
  );
};

export default AuthContext;
