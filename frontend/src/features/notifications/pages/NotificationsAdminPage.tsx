import React, { useState } from 'react';
import { NotificationStats } from '../components/NotificationStats';
import { NotificationFilters } from '../components/NotificationFilters';
import { NotificationTable } from '../components/NotificationTable';
import { SendNotificationModal } from '../components/SendNotificationModal';
import { TemplateTable } from '../components/TemplateTable';
import { useNotifications } from '../hooks/useNotifications';
import { NotificationsQueryParams } from '../../../types/notification.types';
import { ExportNotificationMenu } from '../components/ExportNotificationMenu';

export const NotificationsAdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sent' | 'templates' | 'analytics'>('sent');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState<NotificationsQueryParams>({ pageNumber: 1, pageSize: 20 });
  
  const { data, isLoading } = useNotifications(filters);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Notifications Center</h1>
          <p className="text-slate-400">Manage, send, and analyze campus notifications.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg font-medium shadow-lg shadow-indigo-500/30 transition-all transform hover:-translate-y-0.5"
        >
          + Send Notification
        </button>
      </div>

      <div className="flex space-x-1 border-b border-slate-700 mb-6">
        {['sent', 'templates', 'analytics'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-4 py-2.5 font-medium text-sm capitalize ${activeTab === tab ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-slate-400 hover:text-slate-300'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'sent' && (
        <div className="space-y-6">
          <NotificationStats />
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-white">Recent Broadcasts</h3>
            <ExportNotificationMenu filters={filters} />
          </div>
          <NotificationFilters filters={filters} setFilters={setFilters} />
          <NotificationTable notifications={data?.items || []} isLoading={isLoading} />
        </div>
      )}

      {activeTab === 'templates' && (
        <div className="space-y-6">
          <TemplateTable onEdit={() => {}} />
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="p-8 text-center text-slate-400 bg-slate-800/20 rounded-xl border border-slate-700">
          Analytics dashboard coming soon.
        </div>
      )}

      <SendNotificationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
