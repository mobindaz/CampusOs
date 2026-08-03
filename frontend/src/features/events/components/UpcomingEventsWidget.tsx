// UpcomingEventsWidget
import React from 'react';
import { useUpcomingEvents } from '../hooks/useUpcomingEvents';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EVENT_TYPE_LABELS, getEventTypeColor } from '../../../types/event.types';

export const UpcomingEventsWidget: React.FC = () => {
  const { data: events, isLoading } = useUpcomingEvents(5);

  return (
    <div className="bg-[#1E293B] border border-gray-800 rounded-xl p-6">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center">
        <Calendar className="w-5 h-5 mr-2 text-indigo-400" />
        Upcoming Events
      </h3>
      
      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3].map(i => <div key={i} className="h-16 bg-gray-800 rounded animate-pulse" />)}
        </div>
      ) : (
        <div className="space-y-4">
          {events?.map(event => (
            <Link key={event.id} to={`/events/${event.id}`} className="block bg-[#0F172A] border border-gray-800 rounded-lg p-3 hover:border-indigo-500/50 transition-colors">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold text-gray-200 text-sm line-clamp-1">{event.title}</h4>
                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getEventTypeColor(event.eventType)}`}>
                  {EVENT_TYPE_LABELS[event.eventType]}
                </span>
              </div>
              <div className="text-xs text-gray-500 flex justify-between">
                <span>{new Date(event.startDate).toLocaleDateString()}</span>
                <span>{event.isOnline ? 'Online' : event.venue}</span>
              </div>
            </Link>
          ))}
          {events?.length === 0 && <p className="text-gray-400 text-sm">No upcoming events.</p>}
        </div>
      )}
    </div>
  );
};
