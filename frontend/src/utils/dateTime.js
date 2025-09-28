// Date and time utility functions

// Format a date string to a more readable format
const formatDate = (dateString, options = {}) => {
  if (!dateString) return '';
  
  const defaultOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  
  const mergedOptions = { ...defaultOptions, ...options };
  
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', mergedOptions).format(date);
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
};

// Format a date to a relative time (e.g., "2 days ago")
const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    // Define time intervals in seconds
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
      second: 1,
    };
    
    // Find the appropriate interval
    for (const [unit, seconds] of Object.entries(intervals)) {
      const interval = Math.floor(diffInSeconds / seconds);
      
      if (interval >= 1) {
        return interval === 1 
          ? `${interval} ${unit} ago` 
          : `${interval} ${unit}s ago`;
      }
    }
    
    return 'just now';
  } catch (error) {
    console.error('Error formatting relative time:', error);
    return dateString;
  }
};

// Format a duration in seconds to HH:MM:SS or MM:SS
const formatDuration = (seconds) => {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  
  const pad = (num) => num.toString().padStart(2, '0');
  
  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(remainingSeconds)}`;
  }
  
  return `${minutes}:${pad(remainingSeconds)}`;
};

// Check if a date is today
const isToday = (dateString) => {
  if (!dateString) return false;
  
  try {
    const date = new Date(dateString);
    const today = new Date();
    
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  } catch (error) {
    console.error('Error checking if date is today:', error);
    return false;
  }
};

// Check if a date is in the past
const isPast = (dateString) => {
  if (!dateString) return false;
  
  try {
    const date = new Date(dateString);
    const now = new Date();
    
    return date < now;
  } catch (error) {
    console.error('Error checking if date is in the past:', error);
    return false;
  }
};

// Check if a date is in the future
const isFuture = (dateString) => {
  if (!dateString) return false;
  
  try {
    const date = new Date(dateString);
    const now = new Date();
    
    return date > now;
  } catch (error) {
    console.error('Error checking if date is in the future:', error);
    return false;
  }
};

// Get the difference between two dates in days
const getDaysDifference = (dateString1, dateString2) => {
  if (!dateString1 || !dateString2) return 0;
  
  try {
    const date1 = new Date(dateString1);
    const date2 = new Date(dateString2);
    
    const diffInTime = Math.abs(date2 - date1);
    return Math.ceil(diffInTime / (1000 * 60 * 60 * 24));
  } catch (error) {
    console.error('Error calculating days difference:', error);
    return 0;
  }
};

export {
  formatDate,
  formatRelativeTime,
  formatDuration,
  isToday,
  isPast,
  isFuture,
  getDaysDifference,
};
