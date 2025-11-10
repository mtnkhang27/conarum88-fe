// app/dashboard/nations/config.tsx
import { CrudConfig } from '@/types/common';
import { Nation } from '@/types/entities/nation';

export const nationsConfig: CrudConfig<Nation> = {
  entityName: 'nation',
  endpoint: 'Nations',
  displayName: 'Quốc gia',
  displayNamePlural: 'Quốc gia',

  columns: [
    {
      key: 'isoCode',
      label: 'Mã ISO',
      type: 'badge',
      sortable: true,
      render: (value) => (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-100 text-blue-800">
          {value}
        </span>
      ),

    },
    {
      key: 'name',
      label: 'Tên Quốc gia',
      type: 'text',
      sortable: true,
    },
    {
      key: 'region',
      label: 'Khu vực',
      type: 'text',
      render: (value?: string) => value || '-',
    },
  ],

  formFields: [
    {
      key: 'name',
      label: 'Tên Quốc gia',
      type: 'text',
      required: true,
      maxLength: 200,
      placeholder: 'Việt Nam',
    },
    {
      key: 'isoCode',
      label: 'Mã ISO',
      type: 'text',
      required: true,
      maxLength: 8,
      placeholder: 'VN',
      helpText: 'Mã ISO quốc gia (VD: VN, USA, UK)',
      transform: (value) => value.toUpperCase(),
    },
    {
      key: 'region',
      label: 'Khu vực',
      type: 'text',
      maxLength: 100,
      placeholder: 'Đông Nam Á',
      helpText: 'Khu vực địa lý (VD: Đông Nam Á, Châu Âu)',
    },
  ],

  searchFields: ['name', 'isoCode', 'region'],
  defaultSort: 'name',
};
