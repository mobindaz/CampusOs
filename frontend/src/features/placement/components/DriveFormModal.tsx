import React from 'react';
import { useForm as useHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { driveSchema, DriveFormData } from '../schemas/placement.schema';
import { PlacementDriveStatus, PlacementDrive } from '../../../types/placement.types';
import { useCreateDrive } from '../hooks/useCreateDrive';
import { useUpdateDrive } from '../hooks/useUpdateDrive';
import { useCompanies } from '../hooks/useCompanies';

interface DriveFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  drive?: PlacementDrive | null;
}

export const DriveFormModal: React.FC<DriveFormModalProps> = ({ isOpen, onClose, drive }) => {
  const { data: companies } = useCompanies();
  const createMutation = useCreateDrive();
  const updateMutation = useUpdateDrive();
  
  const isEditing = !!drive;

  const { register, handleSubmit, formState: { errors }, reset } = useHookForm<DriveFormData>({
    resolver: zodResolver(driveSchema),
    defaultValues: drive ? {
      ...drive,
      driveDate: drive.driveDate.split('T')[0],
      registrationDeadline: drive.registrationDeadline.split('T')[0]
    } : {
      status: PlacementDriveStatus.Upcoming,
      minCgpa: 0,
      backlogsAllowed: 0,
      allowedBranches: []
    }
  });

  React.useEffect(() => {
    if (drive) {
      reset({
        ...drive,
        driveDate: drive.driveDate.split('T')[0],
        registrationDeadline: drive.registrationDeadline.split('T')[0]
      });
    } else {
      reset({ status: PlacementDriveStatus.Upcoming, minCgpa: 0, backlogsAllowed: 0, allowedBranches: [] });
    }
  }, [drive, reset]);

  if (!isOpen) return null;

  const onSubmit = (data: DriveFormData) => {
    if (isEditing) {
      updateMutation.mutate({ id: drive.id, data }, { onSuccess: onClose });
    } else {
      createMutation.mutate(data, { onSuccess: onClose });
    }
  };

  const branches = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto py-10">
      <div className="bg-[#1E293B] w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-700">
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <h2 className="text-xl font-semibold text-white">{isEditing ? 'Edit Placement Drive' : 'Create Placement Drive'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1">Company *</label>
            <select {...register('companyId')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none">
              <option value="">Select Company</option>
              {companies?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            {errors.companyId && <p className="mt-1 text-sm text-red-400">{errors.companyId.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Job Role *</label>
            <input {...register('jobRole')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            {errors.jobRole && <p className="mt-1 text-sm text-red-400">{errors.jobRole.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Drive Title *</label>
            <input {...register('title')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">CTC (LPA) *</label>
            <input type="number" step="0.1" {...register('ctcLpa', { valueAsNumber: true })} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            {errors.ctcLpa && <p className="mt-1 text-sm text-red-400">{errors.ctcLpa.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Location *</label>
            <input {...register('location')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mt-2 mb-2 border-b border-slate-700 pb-1">Eligibility Criteria</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Minimum CGPA *</label>
            <input type="number" step="0.1" {...register('minCgpa', { valueAsNumber: true })} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Backlogs Allowed *</label>
            <input type="number" {...register('backlogsAllowed', { valueAsNumber: true })} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-2">Allowed Branches *</label>
            <div className="flex flex-wrap gap-3">
              {branches.map(branch => (
                <label key={branch} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" value={branch} {...register('allowedBranches')} className="w-4 h-4 rounded border-slate-600 text-indigo-600 focus:ring-indigo-500 bg-[#0F172A]" />
                  <span className="text-sm text-slate-300">{branch}</span>
                </label>
              ))}
            </div>
            {errors.allowedBranches && <p className="mt-1 text-sm text-red-400">{errors.allowedBranches.message}</p>}
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mt-2 mb-2 border-b border-slate-700 pb-1">Schedule & Details</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Drive Date *</label>
            <input type="date" {...register('driveDate')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Registration Deadline *</label>
            <input type="date" {...register('registrationDeadline')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1">Description *</label>
            <textarea {...register('description')} rows={4} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none" />
            {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description.message}</p>}
          </div>

          <div className="md:col-span-2 flex justify-end gap-3 mt-4 pt-4 border-t border-slate-800">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 rounded-lg transition-colors">Cancel</button>
            <button type="submit" disabled={createMutation.isPending || updateMutation.isPending} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50">
              {isEditing ? 'Update Drive' : 'Create Drive'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
