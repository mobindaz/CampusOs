import React from 'react';
import { EVENT_TYPE_LABELS, EVENT_STATUS_LABELS, EventType, EventStatus } from '../../../types/event.types';

interface EventFiltersProps {
  filters: any;
  setFilters: (filters: any) => void;
}

export const EventFilters: React.FC<EventFiltersProps> = ({ filters, setFilters }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value, type } = e.target;
    let finalValue: any = value;
    
    if (value === '') finalValue = undefined;
    else if (name === 'eventType' || name === 'status') finalValue = parseInt(value, 10);
    else if (type === 'checkbox') finalValue = (e.target as HTMLInputElement).checked;

    setFilters((prev: any) => ({ ...prev, [name]: finalValue, pageNumber: 1 }));
  };

  return (
    <div className="bg-[#1E293B] border border-gray-800 rounded-xl p-4 mb-6 flex flex-wrap gap-4 items-center">
      <div className="flex-1 min-w-[200px]">
        <input
          type="text"
          name="searchTerm"
          placeholder="Search events..."
          value={filters.searchTerm || ''}
          onChange={handleChange}
          className="w-full bg-[#0F172A] border border-gray-700 text-gray-200 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
        />
      </div>
      
      <div className="w-full md:w-auto">
        <select
          name="eventType"
          value={filters.eventType || ''}
          onChange={handleChange}
          className="w-full bg-[#0F172A] border border-gray-700 text-gray-200 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
        >
          <option value="">All Types</option>
          {Object.entries(EVENT_TYPE_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>
      </div>

      <div className="w-full md:w-auto">
        <select
          name="status"
          value={filters.status || ''}
          onChange={handleChange}
          className="w-full bg-[#0F172A] border border-gray-700 text-gray-200 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5"
        >
          <option value="">All Statuses</option>
          {Object.entries(EVENT_STATUS_LABELS).map(([val, label]) => (
            <option key={val} value={val}>{label}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="isOnline"
          name="isOnline"
          checked={filters.isOnline || false}
          onChange={handleChange}
          className="w-4 h-4 text-indigo-600 bg-[#0F172A] border-gray-700 rounded focus:ring-indigo-500 focus:ring-2"
        />
        <label htmlFor="isOnline" className="text-sm font-medium text-gray-300">Online Only</label>
      </div>
    </div>
  );
};
