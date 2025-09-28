import { useState, useCallback } from 'react';

interface UseApiOptions<T> {
  onSuccess?: (data: T) => void;
  onError?: (error: any) => void;
  successMessage?: string;
  errorMessage?: string;
  showSuccess?: boolean;
  showError?: boolean;
}

interface UseApiReturn<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
  fetchData: (params?: any) => Promise<T | undefined>;
  reset: () => void;
}

export function useApi<T = any>(
  apiCall: (params?: any) => Promise<T>,
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  const {
    onSuccess,
    onError,
    successMessage,
    errorMessage,
    showSuccess = true,
    showError = true,
  } = options;

  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(
    async (params?: any) => {
      setLoading(true);
      setError(null);

      try {
        const response = await apiCall(params);
        setData(response);

        if (showSuccess && successMessage && typeof window !== 'undefined' && window.showSuccess) {
          window.showSuccess(successMessage);
        }

        if (onSuccess) {
          onSuccess(response);
        }

        return response;
      } catch (err: any) {
        console.error('API call error:', err);
        
        const errorMessageToShow = errorMessage || 
          err.response?.data?.message || 
          err.message || 
          'An error occurred while processing your request.';
        
        setError(errorMessageToShow);
        
        if (showError && typeof window !== 'undefined' && window.showError) {
          window.showError('Error', errorMessageToShow);
        }
        
        if (onError) {
          onError(err);
        }
        
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiCall, onSuccess, onError, successMessage, errorMessage, showSuccess, showError]
  );

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    error,
    loading,
    fetchData,
    reset,
  };
}

export default useApi;
