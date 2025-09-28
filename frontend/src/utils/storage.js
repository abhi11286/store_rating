// Storage utility functions for managing localStorage

// Get item from localStorage
const getItem = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error getting item ${key} from localStorage:`, error);
    return defaultValue;
  }
};

// Set item in localStorage
const setItem = (key, value) => {
  try {
    const item = JSON.stringify(value);
    localStorage.setItem(key, item);
  } catch (error) {
    console.error(`Error setting item ${key} in localStorage:`, error);
  }
};

// Remove item from localStorage
const removeItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing item ${key} from localStorage:`, error);
  }
};

// Clear all items from localStorage
const clear = () => {
  try {
    localStorage.clear();
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

// Auth-related storage functions
const authStorage = {
  // User
  getUser: () => getItem('user'),
  setUser: (user) => setItem('user', user),
  removeUser: () => removeItem('user'),
  
  // Token
  getToken: () => getItem('token'),
  setToken: (token) => setItem('token', token),
  removeToken: () => removeItem('token'),
  
  // Clear all auth data
  clearAuth: () => {
    removeItem('user');
    removeItem('token');
  },
};

export { getItem, setItem, removeItem, clear, authStorage };
