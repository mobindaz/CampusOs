import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useEvent } from '../hooks/useEvent';
import { ArrowLeft, MapPin, Video, Calendar, Clock, User, Mail, Phone, Tag } from 'lucide-react';
import { EVENT_TYPE_LABELS, EVENT_STATUS_LABELS, getEventTypeColor, getEventStatusColor } from '../../../types/event.types';

export const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: event, isLoading } = useEvent(id);

  if (isLoading) return <div className="p-8 text-center text-gray-400">Loading event details...</div>;
  if (!event) return <div className="p-8 text-center text-red-400">Event not found</div>;

  return (
    <div className="min-h-screen bg-[#0F172A] p-6">
      <div className="max-w-5xl mx-auto">
        <Link to="/events" className="inline-flex items-center text-indigo-400 hover:text-indigo-300 mb-6 font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Events
        </Link>

        <div className="bg-[#1E293B] border border-gray-800 rounded-2xl overflow-hidden shadow-xl mb-6">
          <div className="h-64 bg-gradient-to-r from-indigo-900 to-purple-900 relative">
            {event.coverImageUrl && (
              <img src={event.coverImageUrl} alt={event.title} className="w-full h-full object-cover mix-blend-overlay opacity-60" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex gap-2 mb-3">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-md ${getEventTypeColor(event.eventType)}`}>
                    {EVENT_TYPE_LABELS[event.eventType]}
                  </span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-md ${getEventStatusColor(event.status)}`}>
                    {EVENT_STATUS_LABELS[event.status]}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">{event.title}</h1>
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-500/20 transition-all flex-shrink-0">
                Register Now
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-xl font-bold text-white mb-4">About this Event</h2>
                <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">{event.description}</div>
              </section>
              
              {event.tags.length > 0 && (
                <section>
                  <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {event.tags.map((tag: string) => (
                      <span key={tag} className="flex items-center text-xs text-gray-300 bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700">
                        <Tag className="w-3 h-3 mr-1.5" /> {tag}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-[#0F172A] border border-gray-800 rounded-xl p-5 space-y-4">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-800 pb-2">Event Details</h3>
                
                <div className="flex items-start">
                  <Calendar className="w-5 h-5 text-indigo-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-white">Date & Time</p>
                    <p className="text-sm text-gray-400">{new Date(event.startDate).toLocaleString()}</p>
                    <p className="text-sm text-gray-400">to {new Date(event.endDate).toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  {event.isOnline ? <Video className="w-5 h-5 text-cyan-400 mr-3 mt-0.5" /> : <MapPin className="w-5 h-5 text-emerald-400 mr-3 mt-0.5" />}
                  <div>
                    <p className="text-sm font-medium text-white">{event.isOnline ? 'Online Event' : 'Venue'}</p>
                    <p className="text-sm text-gray-400">{event.venue}</p>
                    {event.isOnline && event.meetingUrl && (
                      <a href={event.meetingUrl} target="_blank" rel="noreferrer" className="text-sm text-indigo-400 hover:underline">Join Link</a>
                    )}
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-fuchsia-400 mr-3 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-white">Capacity & Entry</p>
                    <p className="text-sm text-gray-400">{event.currentRegistrations} / {event.maxCapacity || 'Unlimited'} Seats</p>
                    <p className="text-sm text-gray-400">{event.entryFee === 0 ? 'Free Entry' : `Fee: ₹${event.entryFee}`}</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0F172A] border border-gray-800 rounded-xl p-5 space-y-4">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-800 pb-2">Organizer</h3>
                <div className="flex items-center">
                  <User className="w-5 h-5 text-gray-500 mr-3" />
                  <p className="text-sm font-medium text-white">{event.organizerName}</p>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-gray-500 mr-3" />
                  <p className="text-sm text-gray-400">{event.organizerEmail}</p>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-gray-500 mr-3" />
                  <p className="text-sm text-gray-400">{event.organizerPhone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
