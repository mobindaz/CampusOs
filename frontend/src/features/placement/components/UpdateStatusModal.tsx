import React from 'react';
import { useForm as useHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { ApplicationStatus, APPLICATION_STATUS_LABELS, StudentPlacementApplication } from '../../../types/placement.types';
import { updateApplicationStatusSchema, UpdateApplicationStatusFormData } from '../schemas/placement.schema';
import { useUpdateApplicationStatus } from '../hooks/useUpdateApplicationStatus';

interface UpdateStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  application: StudentPlacementApplication | null;
}

export const UpdateStatusModal: React.FC<UpdateStatusModalProps> = ({ isOpen, onClose, application }) => {
  const { register, handleSubmit, watch, formState: { errors }, reset } = useHookForm<UpdateApplicationStatusFormData>({
    resolver: zodResolver(updateApplicationStatusSchema),
    defaultValues: { 
      status: application?.status || ApplicationStatus.Applied,
      offeredCtcLpa: application?.offeredCtcLpa || undefined,
      notes: application?.notes || ''
    }
  });

  const updateMutation = useUpdateApplicationStatus();
  const selectedStatus = watch('status');

  // Reset form when application changes
  React.useEffect(() => {
    if (application) {
      reset({
        status: application.status,
        offeredCtcLpa: application.offeredCtcLpa,
        notes: application.notes
      });
    }
  }, [application, reset]);

  if (!isOpen || !application) return null;

  const onSubmit = (data: UpdateApplicationStatusFormData) => {
    updateMutation.mutate(
      { id: application.id, data },
      {
        onSuccess: () => {
          onClose();
        }
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#1E293B] w-full max-w-md rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <h2 className="text-xl font-semibold text-white">Update Application Status</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Student</label>
            <div className="text-white bg-[#0F172A] px-4 py-2 rounded-lg border border-slate-700">
              {application.studentName} ({application.studentBranch})
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
            <select
              {...register('status', { valueAsNumber: true })}
              className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {Object.entries(APPLICATION_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            {errors.status && <p className="mt-1 text-sm text-red-400">{errors.status.message}</p>}
          </div>

          {(Number(selectedStatus) === ApplicationStatus.Selected || Number(selectedStatus) === ApplicationStatus.OfferAccepted) && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Offered CTC (LPA)</label>
              <input
                type="number"
                step="0.01"
                {...register('offeredCtcLpa', { valueAsNumber: true })}
                className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              {errors.offeredCtcLpa && <p className="mt-1 text-sm text-red-400">{errors.offeredCtcLpa.message}</p>}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Notes (Optional)</label>
            <textarea
              {...register('notes')}
              rows={3}
              className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
              placeholder="Add interviewer remarks or specific details..."
            />
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-300 bg-transparent hover:bg-slate-800 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50"
            >
              {updateMutation.isPending ? 'Updating...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
