import React, { useState } from 'react';
import { EventStats } from '../components/EventStats';
import { EventFilters } from '../components/EventFilters';
import { EventsGrid } from '../components/EventsGrid';
import { UpcomingEventsWidget } from '../components/UpcomingEventsWidget';
import { useEvents } from '../hooks/useEvents';
import { useEventStats } from '../hooks/useEventStats';
import { EventModal } from '../components/EventModal';
import { Plus } from 'lucide-react';

export const EventsListPage: React.FC = () => {
  const [filters, setFilters] = useState({ pageNumber: 1, pageSize: 12 });
  const [activeTab, setActiveTab] = useState<'all' | 'upcoming'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: eventsData, isLoading: isLoadingEvents } = useEvents(filters);
  const { data: statsData, isLoading: isLoadingStats } = useEventStats();

  return (
    <div className="min-h-screen bg-[#0F172A] p-6 text-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Events & Calendar</h1>
            <p className="text-gray-400">Manage campus events, workshops, and registrations.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors"
          >
            <Plus className="w-5 h-5" /> Create Event
          </button>
        </div>

        <EventStats stats={statsData} isLoading={isLoadingStats} />

        <div className="flex border-b border-gray-800 mb-6">
          <button 
            className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${activeTab === 'all' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
            onClick={() => setActiveTab('all')}
          >
            All Events
          </button>
          <button 
            className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${activeTab === 'upcoming' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming Feed
          </button>
        </div>

        {activeTab === 'all' ? (
          <div>
            <EventFilters filters={filters} setFilters={setFilters} />
            <EventsGrid events={eventsData?.items || []} isLoading={isLoadingEvents} />
            {/* Pagination would go here */}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-[#1E293B] border border-gray-800 rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Upcoming Schedule</h2>
                <p className="text-gray-400 mb-4">A chronological feed of upcoming events would render here.</p>
              </div>
            </div>
            <div>
              <UpcomingEventsWidget />
            </div>
          </div>
        )}

        <EventModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </div>
  );
};
