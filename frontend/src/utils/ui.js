// UI utility functions

// Scroll to the top of the page smoothly
export const scrollToTop = (behavior = 'smooth') => {
  window.scrollTo({
    top: 0,
    behavior,
  });
};

// Scroll to an element by ID
export const scrollToElement = (elementId, offset = 80) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth',
    });
  }
};

// Toggle body scroll (useful for modals)
export const toggleBodyScroll = (enable) => {
  if (typeof window !== 'undefined') {
    document.body.style.overflow = enable ? 'auto' : 'hidden';
  }
};

// Copy text to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy text:', error);
    return false;
  }
};

// Debounce function to limit the rate at which a function can fire
// eslint-disable-next-line no-unused-vars
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function to limit the rate at which a function can fire
// eslint-disable-next-line no-unused-vars
export const throttle = (func, limit) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Generate a unique ID
export const generateId = (prefix = 'id') => {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
};

// Check if the current device is a mobile device
export const isMobileDevice = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

// Check if the current device is a touch device
export const isTouchDevice = () => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

// Get the current viewport dimensions
export const getViewportDimensions = () => {
  return {
    width: Math.max(
      document.documentElement.clientWidth || 0,
      window.innerWidth || 0
    ),
    height: Math.max(
      document.documentElement.clientHeight || 0,
      window.innerHeight || 0
    ),
  };
};

// Add a class to the HTML element (useful for dark mode, etc.)
export const addHtmlClass = (className) => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.add(className);
  }
};

// Remove a class from the HTML element
export const removeHtmlClass = (className) => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove(className);
  }
};

// Toggle a class on the HTML element
export const toggleHtmlClass = (className) => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle(className);
  }
};

// Check if an element is in the viewport
export const isInViewport = (element) => {
  if (!element) return false;
  
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};

// Check if an element is partially in the viewport
export const isPartiallyInViewport = (element) => {
  if (!element) return false;
  
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;
  
  const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
  const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);
  
  return (vertInView && horInView);
};

// Add an event listener that will be automatically cleaned up
// eslint-disable-next-line no-unused-vars
export const addCleanupEventListener = (target, event, callback, options) => {
  if (!target || !event || !callback) return () => {};
  
  target.addEventListener(event, callback, options);
  
  // Return a cleanup function
  return () => {
    target.removeEventListener(event, callback, options);
  };
};

// Format a number with commas as thousands separators
export const formatNumber = (number) => {
  return number?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
