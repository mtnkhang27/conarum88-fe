// components/ui/Modal.tsx
import React from 'react';
import { Button } from './Button';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ title, onClose, children }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-card rounded-xl shadow-xl max-w-md w-full border border-border">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <h2 className="text-xl font-bold">{title}</h2>
        <button onClick={onClose} className="text-text-muted hover:text-text transition-colors">
          ✕
        </button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
);
