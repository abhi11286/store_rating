// Validation utility functions

// Check if a string is empty or contains only whitespace
const isEmpty = (value) => {
  return !value || value.trim() === '';
};

// Check if a string has at least a minimum length
const minLength = (value, min) => {
  return value && value.length >= min;
};

// Check if a string has at most a maximum length
const maxLength = (value, max) => {
  return value && value.length <= max;
};

// Check if a string is a valid email
const isEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

// Check if a string is a valid URL
const isUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (e) {
    return false;
  }
};

// Check if a string contains only letters and numbers
const isAlphanumeric = (value) => {
  const re = /^[a-zA-Z0-9]+$/;
  return re.test(value);
};

// Check if a value is a number
const isNumber = (value) => {
  return !isNaN(value) && isFinite(value);
};

// Check if a number is within a range
const isInRange = (value, min, max) => {
  const num = Number(value);
  return !isNaN(num) && num >= min && num <= max;
};

// Validate password strength
const validatePassword = (password) => {
  const errors = [];
  
  if (!minLength(password, 8)) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[^A-Za-z0-9]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate email
const validateEmail = (email) => {
  if (isEmpty(email)) {
    return {
      isValid: false,
      error: 'Email is required',
    };
  }
  
  if (!isEmail(email)) {
    return {
      isValid: false,
      error: 'Please enter a valid email address',
    };
  }
  
  return {
    isValid: true,
  };
};

// Validate required field
const validateRequired = (value, fieldName) => {
  if (isEmpty(value)) {
    return {
      isValid: false,
      error: `${fieldName} is required`,
    };
  }
  
  return {
    isValid: true,
  };
};

// Validate number range
const validateNumberRange = (value, min, max, fieldName) => {
  if (!isNumber(value)) {
    return {
      isValid: false,
      error: `${fieldName} must be a number`,
    };
  }
  
  const num = Number(value);
  
  if (num < min || num > max) {
    return {
      isValid: false,
      error: `${fieldName} must be between ${min} and ${max}`,
    };
  }
  
  return {
    isValid: true,
  };
};

export {
  isEmpty,
  minLength,
  maxLength,
  isEmail,
  isUrl,
  isAlphanumeric,
  isNumber,
  isInRange,
  validatePassword,
  validateEmail,
  validateRequired,
  validateNumberRange,
};
