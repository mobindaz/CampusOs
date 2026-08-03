import React, { useState } from 'react';
import { TeacherListItem, TeacherStatus, TEACHER_STATUS_LABELS } from '../../../types/teacher.types';
import { useUpdateTeacherStatus } from '../hooks/useUpdateTeacherStatus';

interface TeacherStatusModalProps {
  teacher: TeacherListItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TeacherStatusModal: React.FC<TeacherStatusModalProps> = ({ teacher, isOpen, onClose }) => {
  const [status, setStatus] = useState<TeacherStatus>(teacher?.status || TeacherStatus.Active);
  const [reason, setReason] = useState('');
  
  const { mutate, isPending } = useUpdateTeacherStatus();

  // Reset when opened
  React.useEffect(() => {
    if (teacher && isOpen) {
      setStatus(teacher.status);
      setReason('');
    }
  }, [teacher, isOpen]);

  if (!isOpen || !teacher) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ id: teacher.id, status, reason }, {
      onSuccess: () => {
        onClose();
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#1E293B] border border-slate-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="p-4 border-b border-slate-700">
          <h2 className="text-xl font-semibold text-white">Change Teacher Status</h2>
          <p className="text-sm text-slate-400 mt-1">Update status for {teacher.firstName} {teacher.lastName}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">New Status</label>
            <select 
              value={status} 
              onChange={(e) => setStatus(Number(e.target.value))}
              className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {Object.entries(TEACHER_STATUS_LABELS).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Reason / Remarks (Optional)</label>
            <textarea 
              value={reason} 
              onChange={(e) => setReason(e.target.value)}
              placeholder="Provide a reason for this status change..."
              className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none h-24 resize-none"
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={isPending || status === teacher.status} className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-600/50 text-white rounded-lg transition-colors">
              {isPending ? 'Saving...' : 'Update Status'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
