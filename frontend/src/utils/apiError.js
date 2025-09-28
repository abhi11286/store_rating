// API Error handling utility

class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
    
    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }
}

// Format error response from API
const formatError = (error) => {
  // Handle network errors
  if (error.message === 'Network Error') {
    return {
      message: 'Network Error: Unable to connect to the server. Please check your internet connection.',
      status: 0,
      data: null,
    };
  }

  // Handle timeouts
  if (error.code === 'ECONNABORTED') {
    return {
      message: 'Request timeout. The server took too long to respond.',
      status: 408,
      data: null,
    };
  }

  // Handle API response errors
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const { status, data } = error.response;
    
    // Handle common HTTP error statuses
    switch (status) {
      case 400:
        return {
          message: data.message || 'Bad Request: The request was invalid.',
          status,
          data: data.errors || data,
        };
      case 401:
        return {
          message: data.message || 'Unauthorized: Please authenticate to access this resource.',
          status,
          data,
        };
      case 403:
        return {
          message: data.message || 'Forbidden: You do not have permission to access this resource.',
          status,
          data,
        };
      case 404:
        return {
          message: data.message || 'Not Found: The requested resource was not found.',
          status,
          data,
        };
      case 422:
        return {
          message: data.message || 'Validation Error: The given data was invalid.',
          status,
          data: data.errors || data,
        };
      case 500:
        return {
          message: 'Internal Server Error: Something went wrong on our end. Please try again later.',
          status,
          data,
        };
      case 503:
        return {
          message: 'Service Unavailable: The service is temporarily unavailable. Please try again later.',
          status,
          data,
        };
      default:
        return {
          message: data.message || `Error: Received status code ${status}`,
          status,
          data,
        };
    }
  }

  // Handle request errors where no response was received
  if (error.request) {
    return {
      message: 'No response received from the server. Please try again later.',
      status: 0,
      data: null,
    };
  }

  // Something happened in setting up the request that triggered an Error
  return {
    message: error.message || 'An unexpected error occurred.',
    status: 0,
    data: null,
  };
};

// Handle API errors and show appropriate messages
const handleApiError = (error, options = {}) => {
  const { showToast = true, defaultMessage = 'An error occurred. Please try again.' } = options;
  const formattedError = formatError(error);
  
  // Log the error for debugging
  console.error('API Error:', {
    message: formattedError.message,
    status: formattedError.status,
    data: formattedError.data,
    originalError: error,
  });
  
  // Show toast notification if enabled
  if (showToast && typeof window !== 'undefined') {
    // You can integrate with a toast library here
    // For example: toast.error(formattedError.message || defaultMessage);
    console.log('Toast:', formattedError.message || defaultMessage);
  }
  
  return formattedError;
};

export { ApiError, formatError, handleApiError };
