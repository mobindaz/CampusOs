import React from 'react';
import { Notification } from '../../../types/notification.types';
import { NotificationTableRow } from './NotificationTableRow';

interface Props {
  notifications: Notification[];
  isLoading: boolean;
}

export const NotificationTable: React.FC<Props> = ({ notifications, isLoading }) => {
  if (isLoading) {
    return <div className="w-full h-64 flex items-center justify-center text-slate-400">Loading notifications...</div>;
  }

  if (!notifications.length) {
    return <div className="w-full p-8 text-center text-slate-400 bg-slate-800/20 rounded-xl border border-slate-700/50">No notifications found.</div>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900/50">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-800 text-slate-300 text-sm font-semibold uppercase tracking-wider">
            <th className="p-4">Title</th>
            <th className="p-4">Type</th>
            <th className="p-4">Priority</th>
            <th className="p-4">Channel</th>
            <th className="p-4">Target</th>
            <th className="p-4">Sent At</th>
            <th className="p-4 text-right">Recipients</th>
          </tr>
        </thead>
        <tbody>
          {notifications.map(n => <NotificationTableRow key={n.id} notification={n} />)}
        </tbody>
      </table>
    </div>
  );
};
