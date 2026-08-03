import React, { useState } from 'react';
import { Modal } from '../../../components/shared/Modal';
import { StudentListItem, StudentStatus, STATUS_LABELS, getStatusColor } from '../../../types/student.types';
// @ts-ignore
import { Button } from '../../../components/ui/Button/Button';
import { Badge } from '../../../components/shared/Badge';

interface StudentStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentListItem | null;
  onStatusChange: (id: string, status: StudentStatus) => void;
  isLoading: boolean;
}

export function StudentStatusModal({ isOpen, onClose, student, onStatusChange, isLoading }: StudentStatusModalProps) {
  const [newStatus, setNewStatus] = useState<StudentStatus>(StudentStatus.Active);

  React.useEffect(() => {
    if (student) {
      setNewStatus(student.status);
    }
  }, [student]);

  if (!student) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Change Student Status" size="sm">
      <div className="mb-6">
        <p className="text-sm text-gray-400 mb-2">Current Status for <span className="text-white font-medium">{student.firstName} {student.lastName}</span>:</p>
        <Badge variant="custom" className={getStatusColor(student.status)}>{STATUS_LABELS[student.status]}</Badge>
      </div>

      <div className="space-y-3 mb-6">
        <label className="text-sm font-medium text-gray-300 block">New Status</label>
        {[
          StudentStatus.Active, 
          StudentStatus.Inactive, 
          StudentStatus.Suspended, 
          StudentStatus.DroppedOut, 
          StudentStatus.Graduated, 
          StudentStatus.Transferred,
          StudentStatus.OnLeave
        ].map(status => (
          <label key={status} className={`flex items-center p-3 border rounded-xl cursor-pointer transition-colors ${newStatus === status ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 bg-[#0F172A] hover:border-white/20'}`}>
            <input 
              type="radio" 
              name="newStatus" 
              className="mr-3 text-indigo-500 focus:ring-indigo-500 bg-transparent border-white/20"
              checked={newStatus === status}
              onChange={() => setNewStatus(status)}
            />
            <div className="flex-1">
              <span className="text-sm font-medium text-white block">{STATUS_LABELS[status]}</span>
            </div>
            <Badge variant="custom" size="sm" className={getStatusColor(status)}>{STATUS_LABELS[status]}</Badge>
          </label>
        ))}
      </div>

      <div className="flex space-x-3">
        <Button variant="ghost" onClick={onClose} disabled={isLoading} className="flex-1">Cancel</Button>
        <Button variant="primary" onClick={() => onStatusChange(student.id, newStatus)} disabled={isLoading || newStatus === student.status} className="flex-1">
          {isLoading ? 'Updating...' : 'Update Status'}
        </Button>
      </div>
    </Modal>
  );
}
