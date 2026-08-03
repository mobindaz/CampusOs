import React from 'react';
import { Search, Filter } from 'lucide-react';
import { PlacementDriveStatus, PlacementDrivesQueryParams } from '../../../types/placement.types';

interface DriveFiltersProps {
  filters: PlacementDrivesQueryParams;
  onChange: (filters: PlacementDrivesQueryParams) => void;
}

export const DriveFilters: React.FC<DriveFiltersProps> = ({ filters, onChange }) => {
  return (
    <div className="bg-[#1E293B] p-4 rounded-xl border border-slate-800/50 mb-6 flex flex-col lg:flex-row gap-4 items-center">
      <div className="relative flex-1 w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search roles, companies..."
          value={filters.searchTerm || ''}
          onChange={(e) => onChange({ ...filters, searchTerm: e.target.value })}
          className="w-full pl-10 pr-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>
      
      <div className="flex gap-4 w-full lg:w-auto">
        <select
          value={filters.status || ''}
          onChange={(e) => onChange({ ...filters, status: e.target.value ? Number(e.target.value) : undefined })}
          className="px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-indigo-500 flex-1 lg:w-40"
        >
          <option value="">All Status</option>
          <option value={PlacementDriveStatus.Upcoming}>Upcoming</option>
          <option value={PlacementDriveStatus.RegistrationOpen}>Registration Open</option>
          <option value={PlacementDriveStatus.Ongoing}>Ongoing</option>
          <option value={PlacementDriveStatus.Completed}>Completed</option>
        </select>

        <select
          value={filters.minCTC || ''}
          onChange={(e) => onChange({ ...filters, minCTC: e.target.value ? Number(e.target.value) : undefined })}
          className="px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-indigo-500 flex-1 lg:w-40"
        >
          <option value="">Min CTC</option>
          <option value="5">5+ LPA</option>
          <option value="10">10+ LPA</option>
          <option value="15">15+ LPA</option>
          <option value="20">20+ LPA</option>
        </select>
        
        <button className="p-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors flex items-center justify-center">
          <Filter className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
