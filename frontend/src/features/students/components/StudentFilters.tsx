import React from 'react';
import { Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { StudentsQueryParams, StudentStatus, Gender, STATUS_LABELS, GENDER_LABELS } from '../../../types/student.types';
// @ts-ignore
import { Button } from '../../../components/ui/Button/Button';

interface StudentFiltersProps {
  filters: StudentsQueryParams;
  onFiltersChange: (filters: StudentsQueryParams) => void;
  onReset: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export function StudentFilters({ filters, onFiltersChange, onReset, isOpen, onClose }: StudentFiltersProps) {
  const updateFilter = (key: keyof StudentsQueryParams, value: any) => {
    onFiltersChange({ ...filters, [key]: value, pageNumber: 1 });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 300 }}
          className="fixed inset-y-0 right-0 w-80 bg-[#1E293B] border-l border-white/10 shadow-2xl z-40 flex flex-col"
        >
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <h3 className="text-lg font-medium text-white flex items-center">
              <Filter className="w-5 h-5 mr-2" /> Filters
            </h3>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Status */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-3">Status</label>
              <div className="space-y-2">
                {[StudentStatus.Active, StudentStatus.Inactive, StudentStatus.Graduated].map(status => (
                  <label key={status} className="flex items-center text-sm text-gray-400">
                    <input 
                      type="radio" 
                      name="status"
                      checked={filters.status === status}
                      onChange={() => updateFilter('status', status)}
                      className="mr-2 bg-[#0F172A] border-white/20 text-indigo-500 focus:ring-indigo-500"
                    />
                    {STATUS_LABELS[status]}
                  </label>
                ))}
              </div>
            </div>

            {/* Gender */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-3">Gender</label>
              <div className="flex space-x-4">
                {[Gender.Male, Gender.Female].map(gender => (
                  <label key={gender} className="flex items-center text-sm text-gray-400">
                    <input 
                      type="radio" 
                      name="gender"
                      checked={filters.gender === gender}
                      onChange={() => updateFilter('gender', gender)}
                      className="mr-2 bg-[#0F172A] border-white/20 text-indigo-500 focus:ring-indigo-500"
                    />
                    {GENDER_LABELS[gender]}
                  </label>
                ))}
              </div>
            </div>

            {/* Semester */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-3">Semester</label>
              <div className="grid grid-cols-4 gap-2">
                {[1,2,3,4,5,6,7,8].map(sem => (
                  <button
                    key={sem}
                    onClick={() => updateFilter('semester', filters.semester === sem ? undefined : sem)}
                    className={`py-1 rounded-md text-sm transition-colors ${
                      filters.semester === sem 
                        ? 'bg-indigo-500 text-white' 
                        : 'bg-[#0F172A] text-gray-400 border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {sem}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Department Filter */}
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">Department Scope</label>
              <select
                value={filters.departmentId || ''}
                onChange={(e) => updateFilter('departmentId', e.target.value || undefined)}
                className="w-full px-3 py-2 bg-[#0F172A] border border-white/10 rounded-lg text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
              >
                <option value="">All Master Departments</option>
                <option value="dept-cs">Computer Science & Engineering</option>
                <option value="dept-ee">Electrical Engineering</option>
                <option value="dept-me">Mechanical Engineering</option>
                <option value="dept-ba">Business Administration</option>
              </select>
            </div>

          </div>

          <div className="p-4 border-t border-white/10 flex space-x-3">
            <Button variant="ghost" onClick={onReset} className="flex-1">Clear All</Button>
            <Button variant="primary" onClick={onClose} className="flex-1">Apply</Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
