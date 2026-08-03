import React from 'react';
import { Download } from 'lucide-react';
import { useExportNotifications } from '../hooks/useExportNotifications';
import { NotificationsQueryParams } from '../../../types/notification.types';

export const ExportNotificationMenu: React.FC<{ filters: NotificationsQueryParams }> = ({ filters }) => {
  const exportMutation = useExportNotifications();

  return (
    <div className="flex gap-2">
      <button 
        onClick={() => exportMutation.mutate({ ...filters, type: 'excel' })}
        disabled={exportMutation.isPending}
        className="flex items-center gap-2 px-3 py-2 bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 rounded-lg hover:bg-emerald-600/30 transition-colors"
      >
        <Download size={16} /> Excel
      </button>
      <button 
        onClick={() => exportMutation.mutate({ ...filters, type: 'pdf' })}
        disabled={exportMutation.isPending}
        className="flex items-center gap-2 px-3 py-2 bg-red-600/20 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-600/30 transition-colors"
      >
        <Download size={16} /> PDF
      </button>
    </div>
  );
};
