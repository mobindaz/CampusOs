import React from 'react';
import { SearchInput } from '../../../components/shared/SearchInput';
import { Select } from '../../../components/shared/Select';
import { ITEM_CATEGORY_LABELS, ITEM_CONDITION_LABELS, ItemCategory, ItemCondition, ListingStatus, LISTING_STATUS_LABELS } from '../../../types/marketplace.types';
import { MarketplaceItemsQueryParams } from '../../../types/marketplace.types';
import { Filter } from 'lucide-react';

interface MarketplaceFiltersProps {
  filters: MarketplaceItemsQueryParams;
  setFilters: React.Dispatch<React.SetStateAction<MarketplaceItemsQueryParams>>;
}

export const MarketplaceFilters: React.FC<MarketplaceFiltersProps> = ({ filters, setFilters }) => {
  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...Object.entries(ITEM_CATEGORY_LABELS).map(([val, label]) => ({
      value: val,
      label,
    })),
  ];

  const conditionOptions = [
    { value: '', label: 'Any Condition' },
    ...Object.entries(ITEM_CONDITION_LABELS).map(([val, label]) => ({
      value: val,
      label,
    })),
  ];

  const statusOptions = [
    { value: '', label: 'Any Status' },
    ...Object.entries(LISTING_STATUS_LABELS).map(([val, label]) => ({
      value: val,
      label,
    })),
  ];

  const handleSearchChange = (val: string) => {
    setFilters((prev) => ({ ...prev, searchTerm: val, pageNumber: 1 }));
  };

  return (
    <div className="bg-slate-800 rounded-xl p-4 border border-slate-700/50 mb-6 shadow-sm">
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 w-full relative">
          <SearchInput
            placeholder="Search for items..."
            value={filters.searchTerm || ''}
            onChange={handleSearchChange}
            className="w-full bg-slate-900 border-slate-700 text-white"
          />
        </div>
        
        <div className="flex flex-wrap md:flex-nowrap gap-3 w-full md:w-auto">
          <Select
            options={categoryOptions}
            value={filters.category?.toString() || ''}
            onChange={(val) => setFilters(prev => ({ ...prev, category: val ? Number(val) : undefined, pageNumber: 1 }))}
            className="w-full md:w-40 bg-slate-900 text-slate-200 border-slate-700"
            icon={<Filter size={16} />}
          />
          <Select
            options={conditionOptions}
            value={filters.condition?.toString() || ''}
            onChange={(val) => setFilters(prev => ({ ...prev, condition: val ? Number(val) : undefined, pageNumber: 1 }))}
            className="w-full md:w-40 bg-slate-900 text-slate-200 border-slate-700"
          />
          <Select
            options={statusOptions}
            value={filters.status?.toString() || ''}
            onChange={(val) => setFilters(prev => ({ ...prev, status: val ? Number(val) : undefined, pageNumber: 1 }))}
            className="w-full md:w-40 bg-slate-900 text-slate-200 border-slate-700"
          />
        </div>
      </div>
    </div>
  );
};
