import React from 'react';
import { EventRegistration, REGISTRATION_STATUS_LABELS, getRegistrationStatusColor, RegistrationStatus } from '../../../types/event.types';
import { Check, X, MoreVertical } from 'lucide-react';

interface RegistrationsTableProps {
  registrations: EventRegistration[];
  onMarkAttendance: (id: string) => void;
  onCancelRegistration: (id: string) => void;
}

export const RegistrationsTable: React.FC<RegistrationsTableProps> = ({ registrations, onMarkAttendance, onCancelRegistration }) => {
  return (
    <div className="bg-[#1E293B] border border-gray-800 rounded-xl overflow-hidden mt-8">
      <div className="p-5 border-b border-gray-800">
        <h3 className="text-lg font-bold text-white">Event Registrations</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="text-xs text-gray-400 uppercase bg-[#0F172A] border-b border-gray-800">
            <tr>
              <th className="px-6 py-4 font-medium">Student Name</th>
              <th className="px-6 py-4 font-medium">Enrollment No.</th>
              <th className="px-6 py-4 font-medium">Department</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Registered At</th>
              <th className="px-6 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {registrations.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">No registrations yet.</td>
              </tr>
            ) : registrations.map((reg) => (
              <tr key={reg.id} className="border-b border-gray-800/50 hover:bg-gray-800/20 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-200">{reg.studentName}</td>
                <td className="px-6 py-4">{reg.enrollmentNo}</td>
                <td className="px-6 py-4">{reg.department}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded border ${getRegistrationStatusColor(reg.status)}`}>
                    {REGISTRATION_STATUS_LABELS[reg.status]}
                  </span>
                </td>
                <td className="px-6 py-4">{new Date(reg.registeredAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    {reg.status === RegistrationStatus.Registered && (
                      <>
                        <button 
                          onClick={() => onMarkAttendance(reg.id)}
                          className="p-1.5 text-green-400 hover:bg-green-400/10 rounded transition-colors"
                          title="Mark Attended"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => onCancelRegistration(reg.id)}
                          className="p-1.5 text-red-400 hover:bg-red-400/10 rounded transition-colors"
                          title="Cancel Registration"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    <button className="p-1.5 text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
