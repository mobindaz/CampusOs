import React from 'react';
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateStatusSchema, UpdateStatusFormData } from '../schemas/complaint.schema';
import { useUpdateComplaintStatus } from '../hooks/useUpdateComplaintStatus';
import { ComplaintStatus, COMPLAINT_STATUS_LABELS } from '../../../types/complaint.types';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface UpdateStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  complaintId: string;
  currentStatus: ComplaintStatus;
}

export const UpdateStatusModal: React.FC<UpdateStatusModalProps> = ({ isOpen, onClose, complaintId, currentStatus }) => {
  const { register, handleSubmit, formState: { errors }, watch } = useRHForm<UpdateStatusFormData>({
    resolver: zodResolver(updateStatusSchema),
    defaultValues: { status: currentStatus }
  });
  const updateStatus = useUpdateComplaintStatus();
  
  const statusValue = watch('status');
  const needsResolution = Number(statusValue) === ComplaintStatus.Resolved || Number(statusValue) === ComplaintStatus.Rejected;

  const onSubmit = (data: UpdateStatusFormData) => {
    updateStatus.mutate({ id: complaintId, data: { ...data, status: Number(data.status) } }, {
      onSuccess: () => onClose()
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
            <h2 className="text-xl font-semibold text-white">Update Status</h2>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">New Status</label>
              <select
                {...register('status', { valueAsNumber: true })}
                className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              >
                {Object.entries(COMPLAINT_STATUS_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
              {errors.status && <p className="text-red-400 text-xs mt-1">{errors.status.message}</p>}
            </div>

            {needsResolution && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Resolution Summary / Reason</label>
                <textarea
                  {...register('resolutionSummary')}
                  rows={4}
                  className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
                  placeholder="Explain how this was resolved..."
                />
                {errors.resolutionSummary && <p className="text-red-400 text-xs mt-1">{errors.resolutionSummary.message}</p>}
              </motion.div>
            )}

            <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updateStatus.isPending}
                className="px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors disabled:opacity-50"
              >
                {updateStatus.isPending ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
