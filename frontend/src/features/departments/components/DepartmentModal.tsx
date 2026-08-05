import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm as useHookForm } from 'react-hook-form';
import { Department, DepartmentStatus, CreateDepartmentRequest } from '../../../types/department.types';
import { createDepartmentSchema } from '../schemas/department.schema';

interface DepartmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateDepartmentRequest) => void;
  department?: Department | null;
  isLoading: boolean;
}

export const DepartmentModal: React.FC<DepartmentModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  department,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useHookForm<CreateDepartmentRequest>({
    resolver: zodResolver(createDepartmentSchema),
    defaultValues: {
      status: DepartmentStatus.Active,
    },
  });

  useEffect(() => {
    if (department) {
      reset({
        code: department.code,
        name: department.name,
        description: department.description || '',
        status: department.status,
        hodName: department.hodName,
        hodEmail: department.hodEmail,
        hodPhone: department.hodPhone,
        building: department.building,
        roomNumber: department.roomNumber,
      });
    } else {
      reset({
        code: '',
        name: '',
        description: '',
        status: DepartmentStatus.Active,
        hodName: '',
        hodEmail: '',
        hodPhone: '',
        building: '',
        roomNumber: '',
      });
    }
  }, [department, reset, isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#1E293B] rounded-xl shadow-xl w-full max-w-2xl overflow-hidden border border-slate-700 flex flex-col max-h-[90vh]"
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <h2 className="text-xl font-semibold text-white">
              {department ? 'Edit Department' : 'Create Department'}
            </h2>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            <form id="department-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Department Code</label>
                  <input
                    {...register('code')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="e.g. CS"
                  />
                  {errors.code && <p className="text-red-400 text-xs mt-1">{errors.code.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Department Name</label>
                  <input
                    {...register('name')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="e.g. Computer Science"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-300 mb-1">Description (Optional)</label>
                  <textarea
                    {...register('description')}
                    rows={3}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="Brief description of the department..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">HOD Name</label>
                  <input
                    {...register('hodName')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="Dr. John Doe"
                  />
                  {errors.hodName && <p className="text-red-400 text-xs mt-1">{errors.hodName.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">HOD Email</label>
                  <input
                    {...register('hodEmail')}
                    type="email"
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="john.doe@university.edu"
                  />
                  {errors.hodEmail && <p className="text-red-400 text-xs mt-1">{errors.hodEmail.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">HOD Phone</label>
                  <input
                    {...register('hodPhone')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="+1 234 567 8900"
                  />
                  {errors.hodPhone && <p className="text-red-400 text-xs mt-1">{errors.hodPhone.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Status</label>
                  <select
                    {...register('status', { valueAsNumber: true })}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  >
                    <option value={DepartmentStatus.Active}>Active</option>
                    <option value={DepartmentStatus.Inactive}>Inactive</option>
                    <option value={DepartmentStatus.UnderReview}>Under Review</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Building</label>
                  <input
                    {...register('building')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="Engineering Block"
                  />
                  {errors.building && <p className="text-red-400 text-xs mt-1">{errors.building.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Room Number</label>
                  <input
                    {...register('roomNumber')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="101A"
                  />
                  {errors.roomNumber && <p className="text-red-400 text-xs mt-1">{errors.roomNumber.message}</p>}
                </div>
              </div>
            </form>
          </div>

          <div className="p-6 border-t border-slate-800 flex justify-end gap-3 bg-slate-900/50">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-transparent border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="department-form"
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Department'
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
