import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { 
  TeacherStatus, 
  Designation, 
  Qualification, 
  EmploymentType,
  TEACHER_STATUS_LABELS,
  DESIGNATION_LABELS,
  QUALIFICATION_LABELS,
  EMPLOYMENT_TYPE_LABELS
} from '../../../types/teacher.types';
import { Select } from '../../../components/shared/Select';

interface TeacherFiltersProps {
  isOpen: boolean;
  onClose: () => void;
  filters: any;
  setFilters: (filters: any) => void;
}

export const TeacherFilters: React.FC<TeacherFiltersProps> = ({ isOpen, onClose, filters, setFilters }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-[#1E293B] border-l border-slate-700 shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-700">
              <h2 className="text-lg font-semibold text-white">Filters</h2>
              <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
                <select 
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={filters.status || ''}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value ? Number(e.target.value) : undefined })}
                >
                  <option value="">All Statuses</option>
                  {Object.entries(TEACHER_STATUS_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Designation</label>
                <select 
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={filters.designation || ''}
                  onChange={(e) => setFilters({ ...filters, designation: e.target.value ? Number(e.target.value) : undefined })}
                >
                  <option value="">All Designations</option>
                  {Object.entries(DESIGNATION_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Qualification</label>
                <select 
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={filters.qualification || ''}
                  onChange={(e) => setFilters({ ...filters, qualification: e.target.value ? Number(e.target.value) : undefined })}
                >
                  <option value="">All Qualifications</option>
                  {Object.entries(QUALIFICATION_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Employment Type</label>
                <select 
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={filters.employmentType || ''}
                  onChange={(e) => setFilters({ ...filters, employmentType: e.target.value ? Number(e.target.value) : undefined })}
                >
                  <option value="">All Types</option>
                  {Object.entries(EMPLOYMENT_TYPE_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="p-4 border-t border-slate-700 flex gap-3">
              <button 
                onClick={() => setFilters({})}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
              >
                Reset
              </button>
              <button 
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-lg shadow-indigo-500/20"
              >
                Apply
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
