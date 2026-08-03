import React from 'react';
import { EventCard } from './EventCard';
import { CampusEvent } from '../../../types/event.types';

interface EventsGridProps {
  events: CampusEvent[];
  isLoading: boolean;
}

export const EventsGrid: React.FC<EventsGridProps> = ({ events, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="bg-[#1E293B] border border-gray-800 rounded-xl h-[400px] animate-pulse">
            <div className="h-40 bg-gray-700/50 rounded-t-xl" />
            <div className="p-5 space-y-4">
              <div className="h-6 bg-gray-700/50 rounded w-3/4" />
              <div className="h-4 bg-gray-700/50 rounded w-1/2" />
              <div className="h-4 bg-gray-700/50 rounded w-full mt-8" />
              <div className="flex gap-3 pt-4">
                <div className="h-10 bg-gray-700/50 rounded flex-1" />
                <div className="h-10 bg-gray-700/50 rounded flex-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="bg-[#1E293B] border border-gray-800 rounded-xl p-12 text-center">
        <p className="text-gray-400">No events found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
};
