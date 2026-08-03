import React from 'react';
import { RoomAllocation, ALLOCATION_STATUS_LABELS, getAllocationStatusColor, AllocationStatus } from '../../../types/hostel.types';
import { EmptyState } from '../../../components/shared/EmptyState';
import { formatDate } from '../../../lib/helpers/dateHelpers';

interface AllocationsTableProps {
  allocations: RoomAllocation[];
  isLoading: boolean;
  onVacate: (id: string) => void;
}

export const AllocationsTable: React.FC<AllocationsTableProps> = ({ allocations, isLoading, onVacate }) => {
  if (isLoading) {
    return (
      <div className="w-full bg-[#1E293B] rounded-xl border border-slate-700/50 overflow-hidden shadow-lg animate-pulse">
        <div className="h-12 bg-slate-800/50 border-b border-slate-700/50" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-16 border-b border-slate-700/50" />
        ))}
      </div>
    );
  }

  if (allocations.length === 0) {
    return <EmptyState title="No allocations found" description="No students have been allocated rooms yet." />;
  }

  return (
    <div className="w-full bg-[#1E293B] rounded-xl border border-slate-700/50 overflow-x-auto shadow-lg">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700/50 text-xs uppercase tracking-wider text-slate-400 font-semibold">
            <th className="p-4">Student</th>
            <th className="p-4">Block & Room</th>
            <th className="p-4">Bed</th>
            <th className="p-4">Valid Until</th>
            <th className="p-4">Fee Status</th>
            <th className="p-4">Status</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {allocations.map((alloc) => (
            <tr key={alloc.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
              <td className="p-4">
                <p className="text-sm font-medium text-white">{alloc.studentName}</p>
                <p className="text-xs text-slate-400">{alloc.enrollmentNo}</p>
              </td>
              <td className="p-4">
                <p className="text-sm font-medium text-white">Room {alloc.roomNumber}</p>
                <p className="text-xs text-slate-400">{alloc.blockName}</p>
              </td>
              <td className="p-4 text-sm text-slate-300">Bed {alloc.bedNumber}</td>
              <td className="p-4 text-sm text-slate-300">{formatDate(alloc.validUntil)}</td>
              <td className="p-4">
                {alloc.feePaid ? (
                  <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-xs rounded-md">Paid</span>
                ) : (
                  <span className="px-2 py-1 bg-amber-500/10 text-amber-500 text-xs rounded-md">Pending</span>
                )}
              </td>
              <td className="p-4">
                <span className={`px-2 py-1 text-xs rounded-md border ${getAllocationStatusColor(alloc.status)}`}>
                  {ALLOCATION_STATUS_LABELS[alloc.status]}
                </span>
              </td>
              <td className="p-4">
                {alloc.status === AllocationStatus.Active && (
                  <button
                    onClick={() => onVacate(alloc.id)}
                    className="px-3 py-1.5 bg-red-500/10 text-red-500 hover:bg-red-500/20 text-xs font-medium rounded-lg transition-colors border border-red-500/20"
                  >
                    Vacate
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
