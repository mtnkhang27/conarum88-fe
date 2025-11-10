// Base entity type (cuid + managed)
export interface BaseEntity {
  ID: string;
  createdAt?: string;
  createdBy?: string;
  modifiedAt?: string;
  modifiedBy?: string;
}

// API Response wrapper
export interface ODataResponse<T> {
  value: T[];
  '@odata.count'?: number;
}

// CRUD Config (generic)
export interface CrudConfig<T extends BaseEntity> {
  entityName: string;
  endpoint: string;
  displayName: string;
  displayNamePlural: string;
  columns: ColumnConfig<T, keyof T>[];
  formFields: FormFieldConfig<T, keyof T>[];
  searchFields?: (keyof T)[];
  defaultSort?: keyof T;
}

// Column Config for Table
export interface ColumnConfig<T, K extends keyof T> {
  key: K;
  label: string;
  type?: 'text' | 'number' | 'date' | 'badge' | 'custom';
  sortable?: boolean;
  render?: (value: T[K], row: T) => React.ReactNode; // 👈 fix chỗ này!
  className?: string;
}

// Form Field Config
export interface FormFieldConfig<T, K extends keyof T> {
  key: K;
  label: string;
  type: 'text' | 'number' | 'email' | 'select' | 'textarea' | 'date';
  required?: boolean;
  maxLength?: number;
  minLength?: number;
  placeholder?: string;
  helpText?: string;
  validation?: (value: T[K]) => string | undefined;
  transform?: (value: string) => T[K];
  options?: { value: string; label: string }[];
  className?: string;
}

// Filter/Search Config
export interface FilterConfig {
  searchTerm?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

// API Error
export interface ApiError {
  message: string;
  code?: string;
  details?: unknown;
}
