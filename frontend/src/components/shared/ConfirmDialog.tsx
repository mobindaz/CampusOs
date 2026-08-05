import React from 'react';
import { Modal } from './Modal';
import { AlertTriangle } from 'lucide-react';
// @ts-ignore - Assuming Button exists in ui/Button
import { Button } from '../ui/Button/Button';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: React.ReactNode;
  confirmLabel?: string;
  confirmText?: string;
  confirmVariant?: 'danger' | 'primary';
  isLoading?: boolean;
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  confirmText,
  confirmVariant = 'danger',
  isLoading = false
}: ConfirmDialogProps) {
  const labelText = confirmText || confirmLabel;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex flex-col items-center text-center">
        <div className={`p-4 rounded-full mb-4 ${confirmVariant === 'danger' ? 'bg-red-500/10 text-red-500' : 'bg-indigo-500/10 text-indigo-500'}`}>
          <AlertTriangle className="w-8 h-8" />
        </div>
        <p className="text-gray-300 mb-6">{message}</p>
        
        <div className="flex w-full space-x-3">
          <Button variant="ghost" onClick={onClose} disabled={isLoading} className="flex-1">
            Cancel
          </Button>
          <Button 
            variant={confirmVariant} 
            onClick={onConfirm} 
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? 'Processing...' : labelText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
