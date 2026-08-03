import React from 'react';
import { ComplaintTableRow } from './ComplaintTableRow';
import { ComplaintListItem } from '../../../types/complaint.types';

interface ComplaintTableProps {
  complaints: ComplaintListItem[];
  isLoading: boolean;
}

export const ComplaintTable: React.FC<ComplaintTableProps> = ({ complaints, isLoading }) => {
  return (
    <div className="bg-[#1E293B] border border-white/5 rounded-xl overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5 text-slate-400 text-sm font-medium">
              <th className="px-6 py-4">Ticket</th>
              <th className="px-6 py-4">Details</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Priority</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Assigned To</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-4"><div className="h-4 bg-white/5 rounded w-20"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-white/5 rounded w-48"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-white/5 rounded w-24"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-white/5 rounded w-16"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-white/5 rounded w-20"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-white/5 rounded w-24"></div></td>
                  <td className="px-6 py-4"></td>
                </tr>
              ))
            ) : complaints.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                  No complaints found matching the criteria.
                </td>
              </tr>
            ) : (
              complaints.map(complaint => (
                <ComplaintTableRow key={complaint.id} complaint={complaint} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
