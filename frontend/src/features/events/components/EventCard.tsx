import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Video, Calendar, Users } from 'lucide-react';
import { CampusEvent, EVENT_TYPE_LABELS, getEventTypeColor } from '../../../types/event.types';

interface EventCardProps {
  event: CampusEvent;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const capacityPercentage = event.maxCapacity > 0 ? (event.currentRegistrations / event.maxCapacity) * 100 : 0;
  
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-[#1E293B] border border-gray-800 rounded-xl overflow-hidden flex flex-col group"
    >
      <div className="h-40 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 relative">
        {event.coverImageUrl ? (
          <img src={event.coverImageUrl} alt={event.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Calendar className="w-12 h-12 text-indigo-400/50" />
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`text-xs font-medium px-2.5 py-1 rounded border backdrop-blur-md ${getEventTypeColor(event.eventType)}`}>
            {EVENT_TYPE_LABELS[event.eventType]}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-black/60 text-white backdrop-blur-md border border-gray-600">
            {event.entryFee === 0 ? 'Free' : `₹${event.entryFee}`}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-50 mb-2 line-clamp-2 group-hover:text-indigo-400 transition-colors">
          {event.title}
        </h3>
        
        <div className="space-y-2 mt-auto pt-4">
          <div className="flex items-center text-sm text-gray-400">
            <Calendar className="w-4 h-4 mr-2" />
            {new Date(event.startDate).toLocaleDateString()}
          </div>
          <div className="flex items-center text-sm text-gray-400">
            {event.isOnline ? <Video className="w-4 h-4 mr-2" /> : <MapPin className="w-4 h-4 mr-2" />}
            <span className="truncate">{event.isOnline ? 'Online Event' : event.venue}</span>
          </div>
          
          <div className="pt-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span className="flex items-center"><Users className="w-3 h-3 mr-1"/> Registrations</span>
              <span>{event.currentRegistrations} / {event.maxCapacity || '∞'}</span>
            </div>
            {event.maxCapacity > 0 && (
              <div className="w-full bg-gray-700 rounded-full h-1.5">
                <div 
                  className={`h-1.5 rounded-full ${capacityPercentage >= 100 ? 'bg-red-500' : 'bg-indigo-500'}`}
                  style={{ width: `${Math.min(capacityPercentage, 100)}%` }}
                ></div>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-5 flex gap-3">
          <Link 
            to={`/events/${event.id}`}
            className="flex-1 bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium py-2 px-4 rounded-lg text-center transition-colors border border-gray-700"
          >
            Details
          </Link>
          <button 
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 px-4 rounded-lg text-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={capacityPercentage >= 100}
          >
            {capacityPercentage >= 100 ? 'Full' : 'Register'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
