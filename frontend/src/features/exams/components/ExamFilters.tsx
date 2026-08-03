import React from 'react';
import { SearchInput } from '../../../components/shared/SearchInput';
import { Select } from '../../../components/shared/Select';
import { EXAM_TYPE_LABELS, EXAM_STATUS_LABELS } from '../../../types/exam.types';
import { ExamsQueryParams } from '../../../types/exam.types';

interface ExamFiltersProps {
  filters: ExamsQueryParams;
  onFilterChange: (filters: Partial<ExamsQueryParams>) => void;
}

export const ExamFilters: React.FC<ExamFiltersProps> = ({ filters, onFilterChange }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6 bg-[#1E293B] p-4 rounded-xl border border-slate-700/50">
      <div className="flex-1">
        <SearchInput
          placeholder="Search exams, courses..."
          value={filters.searchTerm || ''}
          onChange={(val) => onFilterChange({ searchTerm: val })}
        />
      </div>
      <div className="flex gap-4">
        <Select
          value={filters.examType?.toString() || ''}
          onChange={(e) => onFilterChange({ examType: e.target.value ? Number(e.target.value) : undefined })}
          className="w-40 bg-[#0F172A] border-slate-700 text-slate-200"
        >
          <option value="">All Types</option>
          {Object.entries(EXAM_TYPE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </Select>

        <Select
          value={filters.status?.toString() || ''}
          onChange={(e) => onFilterChange({ status: e.target.value ? Number(e.target.value) : undefined })}
          className="w-40 bg-[#0F172A] border-slate-700 text-slate-200"
        >
          <option value="">All Statuses</option>
          {Object.entries(EXAM_STATUS_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </Select>

        <Select
          value={filters.semester?.toString() || ''}
          onChange={(e) => onFilterChange({ semester: e.target.value ? Number(e.target.value) : undefined })}
          className="w-32 bg-[#0F172A] border-slate-700 text-slate-200"
        >
          <option value="">Semester</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
            <option key={sem} value={sem}>
              Sem {sem}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
};
