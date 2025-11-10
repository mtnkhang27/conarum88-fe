// components/crud/CrudForm.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { BaseEntity, FormFieldConfig } from '@/types/common';

interface CrudFormProps<T extends BaseEntity> {
  fields: FormFieldConfig<T, keyof T>[]; // ✅ truyền thêm generic thứ 2
  data: Partial<T>;
  onChange: (data: Partial<T>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  loading?: boolean;
  submitLabel?: string;
}


export function CrudForm<T extends BaseEntity>({
  fields,
  data,
  onChange,
  onSubmit,
  onCancel,
  loading,
  submitLabel,
}: CrudFormProps<T>) {
  const { t } = useTranslation();

  const handleFieldChange = (key: keyof T, value: unknown) => {
    const field = fields.find(f => f.key === key) as FormFieldConfig<T, keyof T> | undefined;
    const transformedValue = field?.transform ? field.transform(value as string) : value;
    onChange({ ...data, [key]: transformedValue });
  };

  const renderField = (field: FormFieldConfig<T, keyof T>) => {
    const value = data[field.key] || '';

    const commonClasses = 'w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all';

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            value={String(value)}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
            className={commonClasses}
            placeholder={field.placeholder}
            maxLength={field.maxLength}
            minLength={field.minLength}
            required={field.required}
            rows={4}
          />
        );

      case 'select':
        return (
          <select
            value={String(value)}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
            className={commonClasses}
            required={field.required}
          >
            <option value="">-- {t('common.select', 'Chọn')} --</option>
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      default:
        return (
          <input
            type={field.type}
            value={String(value)}
            onChange={(e) => handleFieldChange(field.key, e.target.value)}
            className={`${commonClasses} ${field.type === 'number' ? 'text-right' : ''}`}
            placeholder={field.placeholder}
            maxLength={field.maxLength}
            minLength={field.minLength}
            required={field.required}
          />
        );
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {fields.map((field) => (
        <div key={String(field.key)}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          {renderField(field)}
          {field.helpText && (
            <p className="mt-1 text-xs text-gray-500">{field.helpText}</p>
          )}
        </div>
      ))}

      <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          {t('common.cancel')}
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
        >
          {loading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t('common.saving')}
            </span>
          ) : (
            submitLabel || t('common.save')
          )}
        </button>
      </div>
    </form>
  );
}