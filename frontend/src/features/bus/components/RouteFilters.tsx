import React from 'react';
import { Search } from 'lucide-react';
import { Select } from '../../../components/shared/Select';
import { VEHICLE_STATUS_LABELS, VehicleStatus } from '../../../types/bus.types';

interface RouteFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: VehicleStatus | undefined;
  onStatusChange: (status: VehicleStatus | undefined) => void;
}

export const RouteFilters: React.FC<RouteFiltersProps> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search by route name, number or driver..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-[#1E293B] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
        />
      </div>
      <div className="w-full sm:w-48">
        <select
          value={statusFilter ?? ''}
          onChange={(e) => onStatusChange(e.target.value ? Number(e.target.value) : undefined)}
          className="w-full px-4 py-2 bg-[#1E293B] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors appearance-none"
        >
          <option value="">All Statuses</option>
          {Object.entries(VEHICLE_STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
