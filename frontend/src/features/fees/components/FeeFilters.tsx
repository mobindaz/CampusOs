import React from 'react';
import { Search } from 'lucide-react';
import { FeeType, PaymentStatus, FEE_TYPE_LABELS, PAYMENT_STATUS_LABELS } from '../../../types/fee.types';

interface FeeFiltersProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  feeType?: FeeType;
  onFeeTypeChange: (val?: FeeType) => void;
  status?: PaymentStatus;
  onStatusChange: (val?: PaymentStatus) => void;
}

export const FeeFilters: React.FC<FeeFiltersProps> = ({
  searchTerm,
  onSearchChange,
  feeType,
  onFeeTypeChange,
  status,
  onStatusChange,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search invoices or students..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-[#172033] border border-slate-700 rounded-lg text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
        />
      </div>
      <div className="flex gap-4">
        <select
          value={feeType || ''}
          onChange={(e) => onFeeTypeChange(e.target.value ? Number(e.target.value) : undefined)}
          className="px-4 py-2 bg-[#172033] border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
        >
          <option value="">All Fee Types</option>
          {Object.entries(FEE_TYPE_LABELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
        
        <select
          value={status || ''}
          onChange={(e) => onStatusChange(e.target.value ? Number(e.target.value) : undefined)}
          className="px-4 py-2 bg-[#172033] border border-slate-700 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
        >
          <option value="">All Statuses</option>
          {Object.entries(PAYMENT_STATUS_LABELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};
