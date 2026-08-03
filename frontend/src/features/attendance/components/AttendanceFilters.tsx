import React from 'react';
import { SearchInput } from '../../../components/shared/SearchInput';
import { Select } from '../../../components/shared/Select';
import { AttendanceQueryParams, AttendanceStatus, AttendanceType, ATTENDANCE_STATUS_LABELS, ATTENDANCE_TYPE_LABELS } from '../../../types/attendance.types';

interface AttendanceFiltersProps {
  filters: AttendanceQueryParams;
  onChange: (filters: AttendanceQueryParams) => void;
}

export const AttendanceFilters: React.FC<AttendanceFiltersProps> = ({ filters, onChange }) => {
  const statusOptions = Object.entries(ATTENDANCE_STATUS_LABELS).map(([value, label]) => ({
    value, label
  }));

  const typeOptions = Object.entries(ATTENDANCE_TYPE_LABELS).map(([value, label]) => ({
    value, label
  }));

  return (
    <div className="bg-[#1E293B] p-4 rounded-xl border border-slate-800 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="lg:col-span-2">
          <SearchInput
            placeholder="Search student..."
            value={filters.searchTerm || ''}
            onChange={(val) => onChange({ ...filters, searchTerm: val, pageNumber: 1 })}
          />
        </div>
        
        <Select
          value={filters.status?.toString() || ''}
          onChange={(e) => onChange({ ...filters, status: e.target.value ? Number(e.target.value) : undefined, pageNumber: 1 })}
          options={[{ value: '', label: 'All Statuses' }, ...statusOptions]}
          className="w-full"
        />

        <Select
          value={filters.type?.toString() || ''}
          onChange={(e) => onChange({ ...filters, type: e.target.value ? Number(e.target.value) : undefined, pageNumber: 1 })}
          options={[{ value: '', label: 'All Types' }, ...typeOptions]}
          className="w-full"
        />

        <input
          type="date"
          className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          value={filters.dateFrom || ''}
          onChange={(e) => onChange({ ...filters, dateFrom: e.target.value, pageNumber: 1 })}
        />

        <input
          type="date"
          className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          value={filters.dateTo || ''}
          onChange={(e) => onChange({ ...filters, dateTo: e.target.value, pageNumber: 1 })}
        />
      </div>
    </div>
  );
};
