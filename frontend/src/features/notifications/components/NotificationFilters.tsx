import React from 'react';
import { NotificationsQueryParams, NotificationType, NotificationPriority, NotificationChannel, NOTIFICATION_TYPE_LABELS, PRIORITY_LABELS, CHANNEL_LABELS } from '../../../types/notification.types';
import { Search } from 'lucide-react';

interface Props {
  filters: NotificationsQueryParams;
  setFilters: (filters: NotificationsQueryParams) => void;
}

export const NotificationFilters: React.FC<Props> = ({ filters, setFilters }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 bg-slate-800/50 p-4 rounded-xl border border-slate-700">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search notifications..." 
          className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          value={filters.searchTerm || ''}
          onChange={e => setFilters({ ...filters, searchTerm: e.target.value })}
        />
      </div>
      
      <select 
        className="bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2"
        value={filters.notificationType || ''}
        onChange={e => setFilters({ ...filters, notificationType: e.target.value ? Number(e.target.value) : undefined })}
      >
        <option value="">All Types</option>
        {Object.entries(NOTIFICATION_TYPE_LABELS).map(([k, v]) => (
          <option key={k} value={k}>{v}</option>
        ))}
      </select>

      <select 
        className="bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2"
        value={filters.priority || ''}
        onChange={e => setFilters({ ...filters, priority: e.target.value ? Number(e.target.value) : undefined })}
      >
        <option value="">All Priorities</option>
        {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
          <option key={k} value={k}>{v}</option>
        ))}
      </select>
    </div>
  );
};
