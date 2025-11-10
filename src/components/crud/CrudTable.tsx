// components/crud/CrudTable.tsx
'use client';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseEntity, ColumnConfig } from '@/types/common';

interface CrudTableProps<T extends BaseEntity> {
  data: T[];
  columns: ColumnConfig<T, keyof T>[];
  loading?: boolean;
  emptyMessage?: string;
  onEdit?: (item: T) => void    ;
  onDelete?: (item: T) => void;
  onPageChange?: (page: number, pageSize: number) => void; // 👈 Thêm callback
  onPageSizeChange?: (pageSize: number) => void;
  page?: number;          // 👈 Controlled page (nhận từ cha)
  totalItems?: number;    // 👈 Tổng số record (từ BE)
  pageSizeOptions?: number[];
  defaultPageSize?: number;
}

export function CrudTable<T extends BaseEntity>({
  data,
  columns,
  loading,
  emptyMessage,
  onEdit,
  onDelete,
  onPageChange,
  onPageSizeChange,

  page: controlledPage,
  totalItems,
  pageSizeOptions = [3, 10, 20, 50],
  defaultPageSize = 3,
}: CrudTableProps<T>) {
  const { t } = useTranslation();
  const [page, setPage] = useState(controlledPage || 1);
  const [pageSize, setPageSize] = useState(defaultPageSize);

  const totalPages = totalItems ? Math.ceil(totalItems / pageSize) : 1;

  const handleChangePage = (newPage: number) => {
    if (newPage >= 1 && (!totalItems || newPage <= totalPages)) {
      setPage(newPage);
      onPageChange?.(newPage, pageSize);
    }
  };

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSize = parseInt(e.target.value);
    setPageSize(newSize);
    setPage(1);
    onPageSizeChange?.(newSize);
  };

  // Khi cha điều khiển page, đồng bộ lại local state
  React.useEffect(() => {
    if (controlledPage && controlledPage !== page) {
      setPage(controlledPage);
    }
  }, [controlledPage]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-12 text-center text-gray-500">
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3">{t('common.loading')}</span>
          </div>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-12 text-center">
          <p className="text-gray-500 text-lg">{emptyMessage || t('common.noData')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={`px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider ${column.className || ''}`}
              >
                {column.label}
              </th>
            ))}
            {(onEdit || onDelete) && (
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                {t('common.actions', 'Thao tác')}
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row) => (
            <tr key={row.ID} className="hover:bg-gray-50 transition-colors">
              {columns.map((column) => (
                <td key={String(column.key)} className={`px-6 py-4 whitespace-nowrap ${column.className || ''}`}>
                  {column.render
                    ? column.render(row[column.key], row)
                    : <span className="text-sm text-gray-900">{String(row[column.key] || '')}</span>
                  }
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(row)}
                      className="inline-flex items-center px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors mr-2"
                    >
                      {t('common.edit')}
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(row)}
                      className="inline-flex items-center px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      {t('common.delete')}
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-between items-center px-6 py-4 bg-gray-50 border-t border-gray-200">
        {/* Dropdown */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>{t('common.rowsPerPage', { defaultValue: 'Hiển thị' })}:</span>
          <select
            value={pageSize}
            onChange={handlePageSizeChange}
            className="border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {t('common.page', { defaultValue: 'Trang' })} {page}/{totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => handleChangePage(page - 1)}
              disabled={page === 1}
              className={`px-3 py-1 rounded-lg border text-sm ${
                page === 1 ? 'text-gray-400 border-gray-200 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100 border-gray-300'
              }`}
            >
              {t('common.prev', { defaultValue: 'Trước' })}
            </button>
            <button
              onClick={() => handleChangePage(page + 1)}
              disabled={totalItems ? page >= totalPages : false}
              className={`px-3 py-1 rounded-lg border text-sm ${
                totalItems && page >= totalPages ? 'text-gray-400 border-gray-200 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100 border-gray-300'
              }`}
            >
              {t('common.next', { defaultValue: 'Sau' })}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
