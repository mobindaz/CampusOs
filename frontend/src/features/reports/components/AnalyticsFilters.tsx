import React from 'react';
import { TimePeriod } from '../../../types/reports.types';
import { Filter, X } from 'lucide-react';

interface Props {
  filters: any;
  setFilters: (filters: any) => void;
}

export const AnalyticsFilters: React.FC<Props> = ({ filters, setFilters }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setFilters({ timePeriod: TimePeriod.ThisMonth });
  };

  return (
    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2 text-slate-400">
        <Filter className="w-4 h-4" />
        <span className="text-sm font-medium">Filters:</span>
      </div>
      
      <select 
        name="timePeriod" 
        value={filters.timePeriod || TimePeriod.ThisMonth} 
        onChange={handleChange}
        className="bg-[#0F172A] border border-slate-700 text-white text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
      >
        <option value={TimePeriod.Today}>Today</option>
        <option value={TimePeriod.ThisWeek}>This Week</option>
        <option value={TimePeriod.ThisMonth}>This Month</option>
        <option value={TimePeriod.ThisQuarter}>This Quarter</option>
        <option value={TimePeriod.ThisYear}>This Year</option>
      </select>

      <select 
        name="departmentId" 
        value={filters.departmentId || ''} 
        onChange={handleChange}
        className="bg-[#0F172A] border border-slate-700 text-white text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
      >
        <option value="">All Departments</option>
        <option value="dept_cs">Computer Science</option>
        <option value="dept_me">Mechanical</option>
      </select>

      <button onClick={handleReset} className="ml-auto flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
        <X className="w-4 h-4" />
        Reset
      </button>
    </div>
  );
};
