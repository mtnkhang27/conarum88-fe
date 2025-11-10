// components/ui/Card.tsx
import React from 'react';
import clsx from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  bordered?: boolean;
}

export const Card: React.FC<CardProps> = ({ bordered = true, className, ...props }) => (
  <div
    className={clsx(
      'bg-card rounded-xl shadow-sm p-6 transition-colors',
      bordered && 'border border-border',
      className
    )}
    {...props}
  />
);
