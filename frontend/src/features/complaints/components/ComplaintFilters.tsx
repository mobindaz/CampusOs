import React from 'react';
import { COMPLAINT_CATEGORY_LABELS, COMPLAINT_PRIORITY_LABELS, COMPLAINT_STATUS_LABELS } from '../../../types/complaint.types';

interface ComplaintFiltersProps {
  filters: any;
  setFilters: (filters: any) => void;
}

export const ComplaintFilters: React.FC<ComplaintFiltersProps> = ({ filters, setFilters }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="flex-1">
        <input
          type="text"
          placeholder="Search tickets by title or number..."
          className="w-full bg-[#1E293B] border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          value={filters.searchTerm || ''}
          onChange={(e) => setFilters((prev: any) => ({ ...prev, searchTerm: e.target.value }))}
        />
      </div>
      <div className="flex gap-4">
        <select
          className="bg-[#1E293B] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500"
          value={filters.category || ''}
          onChange={(e) => setFilters((prev: any) => ({ ...prev, category: e.target.value ? Number(e.target.value) : undefined }))}
        >
          <option value="">All Categories</option>
          {Object.entries(COMPLAINT_CATEGORY_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>

        <select
          className="bg-[#1E293B] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500"
          value={filters.priority || ''}
          onChange={(e) => setFilters((prev: any) => ({ ...prev, priority: e.target.value ? Number(e.target.value) : undefined }))}
        >
          <option value="">All Priorities</option>
          {Object.entries(COMPLAINT_PRIORITY_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>

        <select
          className="bg-[#1E293B] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500"
          value={filters.status || ''}
          onChange={(e) => setFilters((prev: any) => ({ ...prev, status: e.target.value ? Number(e.target.value) : undefined }))}
        >
          <option value="">All Statuses</option>
          {Object.entries(COMPLAINT_STATUS_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};
