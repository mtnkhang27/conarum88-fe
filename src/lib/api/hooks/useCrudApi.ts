// lib/hooks/useCrudApi.ts
import { useCallback } from 'react';
import { useApi } from './useApi';
import { ODataResponse } from '@/types/common';

interface CrudParams {
  filter?: string;
  expand?: string;
  select?: string;
  orderby?: string;
  top?: number;
  skip?: number;
  [key: string]: unknown;
}

function buildQuery(params?: CrudParams): string {
  if (!params) return '';
  const query = Object.entries(params)
    .filter(([_, v]) => v !== undefined && v !== null)
    .map(([key, value]) => `$${key}=${encodeURIComponent(String(value))}`)
    .join('&');
  return query ? `?${query}` : '';
}

export function useCrudApi<T extends { ID: string }>(endpoint: string) {
  const api = useApi<ODataResponse<T>>();

  const fetchAll = useCallback(
    async (params?: CrudParams) => {
      const query = buildQuery(params);
      const response = await api.get(`${endpoint}${query}`);
      return (response as ODataResponse<T>).value || [];
    },
    [api, endpoint]
  );

  const fetchOne = useCallback(
    async (id: string, params?: CrudParams) => {
      const query = buildQuery(params);
      const response = await api.get(`${endpoint}(${id})${query}`);
      return response as unknown as T;
    },
    [api, endpoint]
  );

  const create = useCallback(
    async (data: Omit<T, 'ID'>) => api.post(endpoint, data),
    [api, endpoint]
  );

  const update = useCallback(
    async (id: string, data: Partial<T>) => api.patch(`${endpoint}(${id})`, data),
    [api, endpoint]
  );

  const remove = useCallback(
    async (id: string) => api.delete(`${endpoint}(${id})`),
    [api, endpoint]
  );

  return { ...api, fetchAll, fetchOne, create, update, remove };
}
