'use client';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNationsStore } from '@/store/entities/nationStore';
import { Nation } from '@/types/entities/nation';
import { nationsConfig } from './config';
import { CrudTable } from '@/components/crud/CrudTable';
import { CrudForm } from '@/components/crud/CrudForm';
import { CrudModal } from '@/components/crud/CrudModal';
import { CrudHeader } from '@/components/crud/CrudHeader';

export default function NationsPage() {
    const { t } = useTranslation();
    const { entities, loading, error, fetchAll, create, update, remove, pagination } = useNationsStore();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEntity, setEditingEntity] = useState<Nation | null>(null);
    const [formData, setFormData] = useState<Partial<Nation>>({});

    useEffect(() => {
        fetchAll({ page: pagination.page, pageSize: pagination.pageSize });
    }, [fetchAll, pagination.page, pagination.pageSize]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const action = editingEntity
            ? () => update(editingEntity.ID, formData)
            : () => create(formData as Omit<Nation, keyof import('@/types/common').BaseEntity>);
        await action();
        closeModal();
    };

    const handleEdit = (entity: Nation) => {
        setEditingEntity(entity);
        setFormData({ name: entity.name, isoCode: entity.isoCode, region: entity.region });
        setIsModalOpen(true);
    };

    const handleDelete = async (entity: Nation) => {
        if (confirm(t('crud.deleteConfirm', { entity: nationsConfig.displayName }))) {
            await remove(entity.ID);
        }
    };

    const handleAdd = () => {
        setEditingEntity(null);
        setFormData({});
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingEntity(null);
        setFormData({});
    };

    return (
        <div className="min-h-screen bg-bg p-1 text-text transition-colors">
            <div className="max-w-7xl mx-auto">
                <CrudHeader
                    title={`${t('common.manage', 'Quản lý')} ${nationsConfig.displayNamePlural}`}
                    description={t('crud.description', {
                        entity: nationsConfig.displayNamePlural.toLowerCase(),
                    })}
                    onAdd={handleAdd}
                    addLabel={t('crud.add', { entity: nationsConfig.displayName })}
                />

                {error && (
                    <div className="bg-danger-bg border border-danger-border text-danger-text px-4 py-3 rounded-lg mb-6">
                        {error.message}
                    </div>
                )}

                <CrudTable
                    data={entities}
                    columns={nationsConfig.columns}
                    loading={loading}
                    emptyMessage={t('crud.emptyState', {
                        entity: nationsConfig.displayNamePlural.toLowerCase(),
                    })}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    defaultPageSize={pagination.pageSize}
                    onPageChange={(newPage) => fetchAll({ page: newPage, pageSize: pagination.pageSize })}
                    onPageSizeChange={(newSize) => fetchAll({ page: 1, pageSize: newSize })}

                />

                <CrudModal
                    title={
                        editingEntity
                            ? t('crud.edit', { entity: nationsConfig.displayName })
                            : t('crud.add', { entity: nationsConfig.displayName })
                    }
                    isOpen={isModalOpen}
                    onClose={closeModal}
                >
                    <CrudForm
                        fields={nationsConfig.formFields}
                        data={formData}
                        onChange={setFormData}
                        onSubmit={handleSubmit}
                        onCancel={closeModal}
                        loading={loading}
                        submitLabel={
                            editingEntity ? t('common.update', 'Cập nhật') : t('common.add', 'Thêm mới')
                        }
                    />
                </CrudModal>
            </div>
        </div>
    );
}
