import { create } from 'zustand';
import apiClient from '@/lib/api/client';
import { BaseEntity, ApiError, ODataResponse } from '@/types/common';

interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

interface EntityState<T extends BaseEntity> {
  entities: T[];
  loading: boolean;
  error: ApiError | null;
  selectedEntity: T | null;
  pagination: PaginationState;
}

interface FetchAllOptions {
  page?: number;
  pageSize?: number;
  filter?: string;
  orderBy?: string;
}

interface EntityActions<T extends BaseEntity> {
  fetchAll: (options?: FetchAllOptions) => Promise<void>;
  fetchOne: (id: string) => Promise<T>;
  create: (data: Omit<T, keyof BaseEntity>) => Promise<T>;
  update: (id: string, data: Partial<Omit<T, keyof BaseEntity>>) => Promise<T>;
  remove: (id: string) => Promise<void>;
  setSelectedEntity: (entity: T | null) => void;
  clearError: () => void;
  reset: () => void;
}

export type EntityStore<T extends BaseEntity> = EntityState<T> & EntityActions<T>;

export function createEntityStore<T extends BaseEntity>(endpoint: string) {
  return create<EntityStore<T>>((set, get) => ({
    // --- State ---
    entities: [],
    loading: false,
    error: null,
    selectedEntity: null,
    pagination: { page: 1, pageSize: 10, total: 0 },

    // --- Actions ---
    fetchAll: async (options?: FetchAllOptions) => {
      set({ loading: true, error: null });
      try {
        const page = options?.page ?? get().pagination.page;
        const pageSize = options?.pageSize ?? get().pagination.pageSize;

        // Hỗ trợ filter & sort OData
        const params = new URLSearchParams();
        params.append('$top', pageSize.toString());
        params.append('$skip', ((page - 1) * pageSize).toString());
        if (options?.filter) params.append('$filter', options.filter);
        if (options?.orderBy) params.append('$orderby', options.orderBy);

        const url = `${endpoint}?${params.toString()}`;
        const response = await apiClient.get<ODataResponse<T>>(url);

        set({
          entities: response.data.value || [],
          pagination: {
            page,
            pageSize,
            total: response.data['@odata.count'] ?? response.data.value.length,
          },
          loading: false,
        });
      } catch (error) {
        set({ error: error as ApiError, loading: false });
      }
    },

    fetchOne: async (id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient.get<T>(`${endpoint}(${id})`);
        set({ selectedEntity: response.data, loading: false });
        return response.data;
      } catch (error) {
        set({ error: error as ApiError, loading: false });
        throw error;
      }
    },

    create: async (data) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient.post<T>(endpoint, data);
        await get().fetchAll(); // reload list
        return response.data;
      } catch (error) {
        set({ error: error as ApiError, loading: false });
        throw error;
      }
    },

    update: async (id, data) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient.patch<T>(`${endpoint}(${id})`, data);
        await get().fetchAll();
        return response.data;
      } catch (error) {
        set({ error: error as ApiError, loading: false });
        throw error;
      }
    },

    remove: async (id) => {
      set({ loading: true, error: null });
      try {
        await apiClient.delete(`${endpoint}(${id})`);
        await get().fetchAll();
      } catch (error) {
        set({ error: error as ApiError, loading: false });
        throw error;
      }
    },

    setSelectedEntity: (entity) => set({ selectedEntity: entity }),
    clearError: () => set({ error: null }),
    reset: () =>
      set({
        entities: [],
        loading: false,
        error: null,
        selectedEntity: null,
        pagination: { page: 1, pageSize: 10, total: 0 },
      }),
  }));
}
