// Authentication utility functions

import { authStorage } from './storage';

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!authStorage.getToken();
};

// Get current user
export const getCurrentUser = () => {
  return authStorage.getUser();
};

// Check if current user has a specific role
export const hasRole = (role) => {
  const user = getCurrentUser();
  return user && user.roles && user.roles.includes(role);
};

// Check if current user has any of the specified roles
export const hasAnyRole = (roles) => {
  if (!Array.isArray(roles)) return false;
  const user = getCurrentUser();
  return user && user.roles && user.roles.some(role => roles.includes(role));
};

// Check if current user has all of the specified roles
export const hasAllRoles = (roles) => {
  if (!Array.isArray(roles)) return false;
  const user = getCurrentUser();
  return user && user.roles && roles.every(role => user.roles.includes(role));
};

// Check if current user is the owner of a resource
export const isOwner = (resourceOwnerId) => {
  const user = getCurrentUser();
  return user && user.id === resourceOwnerId;
};

// Redirect to login if not authenticated
export const requireAuth = (to, from, next) => {
  if (!isAuthenticated()) {
    // Store the attempted URL for redirecting after login
    localStorage.setItem('redirectAfterLogin', to.fullPath);
    next({ name: 'Login' });
  } else {
    next();
  }
};

// Redirect to home if already authenticated
export const requireGuest = (to, from, next) => {
  if (isAuthenticated()) {
    next({ name: 'Home' });
  } else {
    next();
  }
};

// Check if user has permission to access a route
export const checkPermission = (to, from, next) => {
  const { meta } = to;
  
  if (meta && meta.requiresAuth && !isAuthenticated()) {
    // Route requires authentication but user is not authenticated
    localStorage.setItem('redirectAfterLogin', to.fullPath);
    next({ name: 'Login' });
    return;
  }
  
  if (meta && meta.roles) {
    const hasRequiredRole = hasAnyRole(meta.roles);
    
    if (!hasRequiredRole) {
      // User doesn't have required role
      next({ name: 'Unauthorized' });
      return;
    }
  }
  
  next();
};

// Get the authentication header for API requests
export const getAuthHeader = () => {
  const token = authStorage.getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Handle successful login
export const handleLoginSuccess = (response) => {
  const { token, user } = response.data;
  
  // Store token and user data
  authStorage.setToken(token);
  authStorage.setUser(user);
  
  // Redirect to the intended URL or home
  const redirectUrl = localStorage.getItem('redirectAfterLogin') || '/';
  localStorage.removeItem('redirectAfterLogin');
  
  return redirectUrl;
};

// Handle logout
export const handleLogout = () => {
  // Clear auth data
  authStorage.clearAuth();
  
  // Redirect to login page
  window.location.href = '/login';
};

// Get user initials for avatar
export const getUserInitials = (user) => {
  if (!user) return '';
  
  const { firstName, lastName, email, username } = user;
  
  if (firstName && lastName) {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }
  
  if (firstName) {
    return firstName.charAt(0).toUpperCase();
  }
  
  if (username) {
    return username.charAt(0).toUpperCase();
  }
  
  if (email) {
    return email.charAt(0).toUpperCase();
  }
  
  return 'U';
};

// Get user display name
export const getUserDisplayName = (user) => {
  if (!user) return 'Guest';
  
  if (user.firstName && user.lastName) {
    return `${user.firstName} ${user.lastName}`;
  }
  
  if (user.firstName) {
    return user.firstName;
  }
  
  if (user.username) {
    return user.username;
  }
  
  if (user.email) {
    return user.email;
  }
  
  return 'User';
};
