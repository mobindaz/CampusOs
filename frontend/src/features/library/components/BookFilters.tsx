import React from 'react';
import { SearchInput } from '../../../components/shared/SearchInput';
import { Select } from '../../../components/shared/Select';
import { BookCategory, BOOK_CATEGORY_LABELS, BookStatus, BOOK_STATUS_LABELS } from '../../../types/library.types';

interface BookFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  category?: BookCategory;
  onCategoryChange: (value?: BookCategory) => void;
  status?: BookStatus;
  onStatusChange: (value?: BookStatus) => void;
  isAvailableOnly: boolean;
  onAvailabilityChange: (value: boolean) => void;
}

export const BookFilters: React.FC<BookFiltersProps> = ({
  searchTerm, onSearchChange,
  category, onCategoryChange,
  status, onStatusChange,
  isAvailableOnly, onAvailabilityChange
}) => {
  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...Object.entries(BOOK_CATEGORY_LABELS).map(([k, v]) => ({ value: k, label: v }))
  ];

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    ...Object.entries(BOOK_STATUS_LABELS).map(([k, v]) => ({ value: k, label: v }))
  ];

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6 bg-[#1E293B] p-4 rounded-xl border border-slate-800">
      <div className="w-full md:w-1/3">
        <SearchInput
          placeholder="Search by title, author, ISBN..."
          value={searchTerm}
          onChange={onSearchChange}
        />
      </div>
      <div className="flex flex-wrap gap-4 w-full md:w-auto">
        <Select
          options={categoryOptions}
          value={category?.toString() || ''}
          onChange={(e) => onCategoryChange(e.target.value ? Number(e.target.value) : undefined)}
          className="w-40"
        />
        <Select
          options={statusOptions}
          value={status?.toString() || ''}
          onChange={(e) => onStatusChange(e.target.value ? Number(e.target.value) : undefined)}
          className="w-40"
        />
        <label className="flex items-center space-x-2 text-sm text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={isAvailableOnly}
            onChange={(e) => onAvailabilityChange(e.target.checked)}
            className="rounded border-slate-600 bg-slate-700 text-indigo-500 focus:ring-indigo-500"
          />
          <span>Available Only</span>
        </label>
      </div>
    </div>
  );
};
