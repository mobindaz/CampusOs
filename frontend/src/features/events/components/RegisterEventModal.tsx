import React from 'react';
import { useForm } from 'react-form-hook'; // simulated import
import { X } from 'lucide-react';
// import useAuthStore from '../../../store/authStore';

interface RegisterEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
}

export const RegisterEventModal: React.FC<RegisterEventModalProps> = ({ isOpen, onClose, eventId }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#1E293B] border border-gray-800 rounded-xl w-full max-w-md">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Register for Event</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-400">Please confirm your details below to register.</p>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
              <input type="text" className="w-full bg-[#0F172A] border border-gray-700 text-gray-200 text-sm rounded-lg p-2.5" defaultValue="John Doe" disabled />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
              <input type="email" className="w-full bg-[#0F172A] border border-gray-700 text-gray-200 text-sm rounded-lg p-2.5" defaultValue="john.doe@example.com" disabled />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Department</label>
              <input type="text" className="w-full bg-[#0F172A] border border-gray-700 text-gray-200 text-sm rounded-lg p-2.5" defaultValue="Computer Science" disabled />
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors text-sm font-medium">Cancel</button>
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors text-sm font-medium">Confirm Registration</button>
          </div>
        </div>
      </div>
    </div>
  );
};
