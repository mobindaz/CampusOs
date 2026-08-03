import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { FeeType, FEE_TYPE_LABELS } from '../../../types/fee.types';
import { createFeeStructureSchema, CreateFeeStructureFormData } from '../schemas/fee.schema';
import { useCreateFeeStructure } from '../hooks/useCreateFeeStructure';

interface FeeStructureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FeeStructureModal: React.FC<FeeStructureModalProps> = ({ isOpen, onClose }) => {
  const { mutate: createStructure, isPending } = useCreateFeeStructure();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateFeeStructureFormData>({
    resolver: zodResolver(createFeeStructureSchema),
  });

  if (!isOpen) return null;

  const onSubmit = (data: CreateFeeStructureFormData) => {
    createStructure(data, {
      onSuccess: () => {
        onClose();
        reset();
      }
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#1E293B] border border-slate-700 rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <h2 className="text-lg font-semibold text-white">Create Fee Structure</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="overflow-y-auto p-6 flex-1">
            <form id="fee-structure-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Name *</label>
                <input
                  type="text"
                  {...register('name')}
                  className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  placeholder="e.g., Computer Science Tuition Fall 2024"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Fee Type *</label>
                  <select
                    {...register('feeType', { valueAsNumber: true })}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  >
                    {Object.entries(FEE_TYPE_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                  {errors.feeType && <p className="mt-1 text-sm text-red-500">{errors.feeType.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Amount *</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('amount')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  />
                  {errors.amount && <p className="mt-1 text-sm text-red-500">{errors.amount.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Department ID *</label>
                  <input
                    type="text"
                    {...register('departmentId')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  />
                  {errors.departmentId && <p className="mt-1 text-sm text-red-500">{errors.departmentId.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Semester *</label>
                  <input
                    type="number"
                    {...register('semester')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  />
                  {errors.semester && <p className="mt-1 text-sm text-red-500">{errors.semester.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Academic Year *</label>
                  <input
                    type="text"
                    {...register('academicYear')}
                    placeholder="2023-2024"
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  />
                  {errors.academicYear && <p className="mt-1 text-sm text-red-500">{errors.academicYear.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Due Date *</label>
                  <input
                    type="date"
                    {...register('dueDate')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                  />
                  {errors.dueDate && <p className="mt-1 text-sm text-red-500">{errors.dueDate.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Description (Optional)</label>
                <textarea
                  {...register('description')}
                  className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500 resize-none"
                  rows={3}
                />
              </div>
            </form>
          </div>
          
          <div className="flex justify-end gap-3 p-6 border-t border-slate-800 bg-[#1E293B]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="fee-structure-form"
              disabled={isPending}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {isPending ? 'Creating...' : 'Create Structure'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
