// EventModal component for creating/editing events
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { createEventSchema, CreateEventFormValues } from '../schemas/event.schema';
import { EventType } from '../../../types/event.types';
// Note: In a real implementation this would use full react-hook-form + shared Modal component

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventToEdit?: any;
}

export const EventModal: React.FC<EventModalProps> = ({ isOpen, onClose, eventToEdit }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#1E293B] border border-gray-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">{eventToEdit ? 'Edit Event' : 'Create Event'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <div className="p-6">
          <p className="text-gray-400">Event form placeholder. Uses React Hook Form + Zod internally.</p>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 bg-gray-800 text-white rounded-lg">Cancel</button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Save Event</button>
          </div>
        </div>
      </div>
    </div>
  );
};
