import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm as useHookForm } from 'react-hook-form';
import { CourseProgram, DegreeLevel, CreateProgramRequest } from '../../../types/department.types';
import { createProgramSchema } from '../schemas/department.schema';
import { useDepartments } from '../hooks/useDepartments';

interface ProgramModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateProgramRequest) => void;
  program?: CourseProgram | null;
  isLoading: boolean;
  defaultDepartmentId?: string;
}

export const ProgramModal: React.FC<ProgramModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  program,
  isLoading,
  defaultDepartmentId,
}) => {
  const { data: departmentsData } = useDepartments({ pageSize: 100 });
  const departments = departmentsData?.items || [];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useHookForm<CreateProgramRequest>({
    resolver: zodResolver(createProgramSchema),
    defaultValues: {
      degreeLevel: DegreeLevel.Undergraduate,
      departmentId: defaultDepartmentId || '',
    },
  });

  useEffect(() => {
    if (program) {
      reset({
        departmentId: program.departmentId,
        code: program.code,
        name: program.name,
        degreeLevel: program.degreeLevel,
        durationYears: program.durationYears,
        totalSemesters: program.totalSemesters,
        totalCredits: program.totalCredits,
      });
    } else {
      reset({
        departmentId: defaultDepartmentId || '',
        code: '',
        name: '',
        degreeLevel: DegreeLevel.Undergraduate,
        durationYears: 4,
        totalSemesters: 8,
        totalCredits: 120,
      });
    }
  }, [program, reset, isOpen, defaultDepartmentId]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#1E293B] rounded-xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-700 flex flex-col max-h-[90vh]"
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <h2 className="text-xl font-semibold text-white">
              {program ? 'Edit Program' : 'Create Course Program'}
            </h2>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            <form id="program-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Department</label>
                <select
                  {...register('departmentId')}
                  className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option value="">Select a department...</option>
                  {departments.map((dep) => (
                    <option key={dep.id} value={dep.id}>
                      {dep.name} ({dep.code})
                    </option>
                  ))}
                </select>
                {errors.departmentId && <p className="text-red-400 text-xs mt-1">{errors.departmentId.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Program Code</label>
                  <input
                    {...register('code')}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="e.g. BSCS"
                  />
                  {errors.code && <p className="text-red-400 text-xs mt-1">{errors.code.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Degree Level</label>
                  <select
                    {...register('degreeLevel', { valueAsNumber: true })}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value={DegreeLevel.Undergraduate}>Undergraduate</option>
                    <option value={DegreeLevel.Postgraduate}>Postgraduate</option>
                    <option value={DegreeLevel.Doctorate}>Doctorate</option>
                    <option value={DegreeLevel.Diploma}>Diploma</option>
                  </select>
                  {errors.degreeLevel && <p className="text-red-400 text-xs mt-1">{errors.degreeLevel.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Program Name</label>
                <input
                  {...register('name')}
                  className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. Bachelor of Science in Computer Science"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Years</label>
                  <input
                    type="number"
                    {...register('durationYears', { valueAsNumber: true })}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                  {errors.durationYears && <p className="text-red-400 text-xs mt-1">{errors.durationYears.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Semesters</label>
                  <input
                    type="number"
                    {...register('totalSemesters', { valueAsNumber: true })}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                  {errors.totalSemesters && <p className="text-red-400 text-xs mt-1">{errors.totalSemesters.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Credits</label>
                  <input
                    type="number"
                    {...register('totalCredits', { valueAsNumber: true })}
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                  {errors.totalCredits && <p className="text-red-400 text-xs mt-1">{errors.totalCredits.message}</p>}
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
              form="program-form"
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isLoading ? 'Saving...' : 'Save Program'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
