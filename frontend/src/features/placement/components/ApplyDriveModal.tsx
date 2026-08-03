import React from 'react';
import { useForm } from 'react-form-hooks';
import { useForm as useHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, FileText, CheckCircle2 } from 'lucide-react';
import { PlacementDrive } from '../../../types/placement.types';
import { applyDriveSchema, ApplyDriveFormData } from '../schemas/placement.schema';
import { useApplyForDrive } from '../hooks/useApplyForDrive';

interface ApplyDriveModalProps {
  isOpen: boolean;
  onClose: () => void;
  drive: PlacementDrive | null;
}

export const ApplyDriveModal: React.FC<ApplyDriveModalProps> = ({ isOpen, onClose, drive }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useHookForm<ApplyDriveFormData>({
    resolver: zodResolver(applyDriveSchema),
    defaultValues: { agreementAccepted: false, resumeUrl: '' }
  });
  
  const applyMutation = useApplyForDrive();

  if (!isOpen || !drive) return null;

  const onSubmit = (data: ApplyDriveFormData) => {
    applyMutation.mutate(
      { driveId: drive.id, data },
      {
        onSuccess: () => {
          reset();
          onClose();
        }
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#1E293B] w-full max-w-md rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <h2 className="text-xl font-semibold text-white">Apply for {drive.company.name}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Resume URL</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FileText className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="url"
                {...register('resumeUrl')}
                placeholder="https://drive.google.com/..."
                className="w-full pl-10 pr-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            {errors.resumeUrl && <p className="mt-1 text-sm text-red-400">{errors.resumeUrl.message}</p>}
          </div>

          <div className="bg-[#0F172A] p-4 rounded-lg border border-slate-800">
            <h4 className="text-sm font-medium text-slate-200 mb-2">Eligibility Check</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Minimum CGPA: {drive.minCgpa}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Allowed Backlogs: {drive.backlogsAllowed}
              </li>
            </ul>
          </div>

          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative flex items-center justify-center mt-0.5">
              <input
                type="checkbox"
                {...register('agreementAccepted')}
                className="peer appearance-none w-5 h-5 border-2 border-slate-600 rounded bg-[#0F172A] checked:bg-indigo-600 checked:border-indigo-600 transition-all"
              />
              <CheckCircle2 className="w-3.5 h-3.5 text-white absolute opacity-0 peer-checked:opacity-100 pointer-events-none" />
            </div>
            <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
              I confirm that I meet the eligibility criteria and the information provided is accurate.
            </span>
          </label>
          {errors.agreementAccepted && <p className="text-sm text-red-400">{errors.agreementAccepted.message}</p>}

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
              disabled={applyMutation.isPending}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {applyMutation.isPending ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
