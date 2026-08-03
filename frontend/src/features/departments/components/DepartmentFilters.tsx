import React from 'react';
import { Search, Filter } from 'lucide-react';
import { DepartmentStatus, DEPARTMENT_STATUS_LABELS } from '../../../types/department.types';

interface DepartmentFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: DepartmentStatus | undefined;
  onStatusChange: (status: DepartmentStatus | undefined) => void;
}

export const DepartmentFilters: React.FC<DepartmentFiltersProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-lg leading-5 bg-[#172033] text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Search departments..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-2">
        <Filter className="h-5 w-5 text-slate-400" />
        <select
          className="block w-full pl-3 pr-10 py-2 text-base border border-slate-700 bg-[#172033] text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg"
          value={statusFilter ?? ''}
          onChange={(e) => onStatusChange(e.target.value ? Number(e.target.value) as DepartmentStatus : undefined)}
        >
          <option value="">All Statuses</option>
          {Object.entries(DEPARTMENT_STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
