// lib/api/client.ts
import axios, { AxiosError, AxiosInstance } from 'axios';
import { ApiError } from '@/types/common';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4004';
const ODATA_PATH = '/odata/v4/betting';

// Create axios instance
export const apiClient: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}${ODATA_PATH}`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if exists
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      message: 'An error occurred',
      code: error.code,
    };

    if (error.response) {
      // Server responded with error
      const data = error.response.data as { error?: { message: string; details?: unknown }; message?: string; details?: unknown };
      apiError.message =
        data?.error?.message || data?.message || error.message;
      apiError.details =
        data?.error?.details || data?.details;
    } else if (error.request) {
      // No response received
      apiError.message = 'No response from server';
    } else {
      // Request setup error
      apiError.message = error.message;
    }

    return Promise.reject(apiError);
  }
);

export default apiClient;