'use client';
import { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

interface CrudHeaderProps {
  title: string;
  description?: string;
  onAdd?: () => void;
  addLabel?: string;
  actions?: ReactNode;
}

export function CrudHeader({ title, description, onAdd, addLabel, actions }: CrudHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        {description && <p className="text-text-muted mt-1">{description}</p>}
      </div>
      <div className="flex gap-2">
        {actions}
        {onAdd && (
          <Button variant="primary" onClick={onAdd}>
            + {addLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
