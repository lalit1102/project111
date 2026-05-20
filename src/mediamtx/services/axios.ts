import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';

/**
 * Initialize and configure Axios instance with global interceptors
 */
const createAxiosInstance = (): AxiosInstance => {
  const baseURL =
    process.env.NEXT_PUBLIC_MEDIAMTX_API_URL || 'http://localhost:9997/v3';

  const instance = axios.create({
    baseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  /**
   * Response interceptor: Handle successful responses and strict error handling
   */
  instance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
      // Extract clean error message for production logging
      const errorMessage =
        (error.response?.data as Record<string, unknown>)?.error ||
        error.message ||
        'An unexpected error occurred';

      console.error('[MediaMTX API Error]', {
        status: error.response?.status,
        message: errorMessage,
        url: error.config?.url,
      });

      // Reject with clean error
      return Promise.reject(new Error(String(errorMessage)));
    }
  );

  return instance;
};

export const api = createAxiosInstance();

export default api; 