// Application configuration

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const APP_CONFIG = {
  // App metadata
  APP_NAME: 'Store Rating System',
  APP_DESCRIPTION: 'A platform for rating and reviewing stores',
  
  // Pagination
  ITEMS_PER_PAGE: 10,
  
  // File uploads
  MAX_FILE_SIZE: 5, // MB
  ALLOWED_FILE_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
  
  // Authentication
  TOKEN_KEY: 'auth_token',
  USER_KEY: 'user_data',
  TOKEN_EXPIRY: 7, // days
  
  // Features
  ENABLE_ANALYTICS: false,
  ENABLE_NOTIFICATIONS: true,
  
  // Theme
  DEFAULT_THEME: 'light', // 'light' or 'dark'
};

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  STORES: {
    BASE: '/stores',
    SEARCH: '/stores/search',
    CATEGORIES: '/stores/categories',
    REVIEWS: (storeId) => `/stores/${storeId}/reviews`,
    PHOTOS: (storeId) => `/stores/${storeId}/photos`,
  },
  REVIEWS: {
    BASE: '/reviews',
    LIKE: (reviewId) => `/reviews/${reviewId}/like`,
    REPORT: (reviewId) => `/reviews/${reviewId}/report`,
  },
  USERS: {
    BASE: '/users',
    PROFILE: (userId) => `/users/${userId}/profile`,
    REVIEWS: (userId) => `/users/${userId}/reviews`,
    PHOTOS: (userId) => `/users/${userId}/photos`,
  },
  UPLOAD: {
    IMAGE: '/upload/image',
    AVATAR: '/upload/avatar',
  },
};

// Available user roles
export const USER_ROLES = {
  ADMIN: 'admin',
  STORE_OWNER: 'store_owner',
  USER: 'user',
};

// Available store categories
export const STORE_CATEGORIES = [
  'Restaurant',
  'Cafe',
  'Bar',
  'Retail',
  'Grocery',
  'Electronics',
  'Fashion',
  'Beauty',
  'Health',
  'Fitness',
  'Education',
  'Entertainment',
  'Other',
];

// Available review ratings
export const REVIEW_RATINGS = [1, 2, 3, 4, 5];

// Available review sort options
export const REVIEW_SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'highest', label: 'Highest Rating' },
  { value: 'lowest', label: 'Lowest Rating' },
  { value: 'most_helpful', label: 'Most Helpful' },
];

// Available store sort options
export const STORE_SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'name_asc', label: 'Name (A-Z)' },
  { value: 'name_desc', label: 'Name (Z-A)' },
  { value: 'rating_high', label: 'Highest Rated' },
  { value: 'rating_low', label: 'Lowest Rated' },
  { value: 'reviews_high', label: 'Most Reviews' },
  { value: 'reviews_low', label: 'Fewest Reviews' },
];

// Form validation messages
export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  EMAIL: 'Please enter a valid email address',
  MIN_LENGTH: (length) => `Must be at least ${length} characters`,
  MAX_LENGTH: (length) => `Must be at most ${length} characters`,
  PASSWORD_MISMATCH: 'Passwords do not match',
  INVALID_URL: 'Please enter a valid URL',
  INVALID_NUMBER: 'Please enter a valid number',
  MIN_VALUE: (min) => `Must be at least ${min}`,
  MAX_VALUE: (max) => `Must be at most ${max}`,
};

// Available themes
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

// Available languages
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
  { code: 'ru', name: 'Русский' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
];

// Social media links
export const SOCIAL_MEDIA = {
  FACEBOOK: 'https://facebook.com',
  TWITTER: 'https://twitter.com',
  INSTAGRAM: 'https://instagram.com',
  LINKEDIN: 'https://linkedin.com',
  YOUTUBE: 'https://youtube.com',
  GITHUB: 'https://github.com',
};

// Available timezones
export const TIMEZONES = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Asia/Dubai',
  'Australia/Sydney',
];

// Available date formats
export const DATE_FORMATS = [
  'MM/DD/YYYY',
  'DD/MM/YYYY',
  'YYYY-MM-DD',
  'MMMM D, YYYY',
  'D MMMM YYYY',
];

// Available time formats
export const TIME_FORMATS = [
  'HH:mm',
  'hh:mm A',
  'hh:mm a',
];

// Available currency codes
export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'RUB', symbol: '₽', name: 'Russian Ruble' },
];

export default {
  ...APP_CONFIG,
  API_ENDPOINTS,
  USER_ROLES,
  STORE_CATEGORIES,
  REVIEW_RATINGS,
  REVIEW_SORT_OPTIONS,
  STORE_SORT_OPTIONS,
  VALIDATION_MESSAGES,
  THEMES,
  LANGUAGES,
  SOCIAL_MEDIA,
  TIMEZONES,
  DATE_FORMATS,
  TIME_FORMATS,
  CURRENCIES,
};
