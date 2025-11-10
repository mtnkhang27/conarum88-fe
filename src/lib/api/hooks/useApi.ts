// lib/hooks/useApi.ts
import { useState, useCallback } from 'react';
import apiClient from '@/lib/api/client';
import { ApiError, ODataResponse } from '@/types/common';
import { AxiosRequestConfig } from 'axios';

interface UseApiOptions {
  onSuccess?: (data: unknown) => void;
  onError?: (error: ApiError) => void;
}

export function useApi<T = unknown>(options?: UseApiOptions) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [data, setData] = useState<T | null>(null);

  const request = useCallback(
    async (config: AxiosRequestConfig) => {
      setLoading(true);
      setError(null);

      try {
        const response = await apiClient.request<T>(config);
        setData(response.data);
        options?.onSuccess?.(response.data);
        return response.data;
      } catch (err) {
        const apiError = err as ApiError;
        setError(apiError);
        options?.onError?.(apiError);
        throw apiError;
      } finally {
        setLoading(false);
      }
    },
    [options]
  );

  const get = useCallback(
    (url: string, config?: AxiosRequestConfig) => request({ method: 'GET', url, ...config }),
    [request]
  );
  const post = useCallback(
    (url: string, data?: unknown, config?: AxiosRequestConfig) => request({ method: 'POST', url, data, ...config }),
    [request]
  );
  const patch = useCallback(
    (url: string, data?: unknown, config?: AxiosRequestConfig) => request({ method: 'PATCH', url, data, ...config }),
    [request]
  );
  const del = useCallback(
    (url: string, config?: AxiosRequestConfig) => request({ method: 'DELETE', url, ...config }),
    [request]
  );

  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setData(null);
  }, []);

  return { loading, error, data, get, post, patch, delete: del, reset };
}
