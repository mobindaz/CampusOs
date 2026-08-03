import React from 'react';
import { HostelRoom } from '../../../types/hostel.types';
import { RoomTableRow } from './RoomTableRow';
import { EmptyState } from '../../../components/shared/EmptyState';

interface RoomTableProps {
  rooms: HostelRoom[];
  isLoading: boolean;
  onAllocate: (room: HostelRoom) => void;
}

export const RoomTable: React.FC<RoomTableProps> = ({ rooms, isLoading, onAllocate }) => {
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

  if (rooms.length === 0) {
    return <EmptyState title="No rooms found" description="Adjust your filters or add a new room." />;
  }

  return (
    <div className="w-full bg-[#1E293B] rounded-xl border border-slate-700/50 overflow-x-auto shadow-lg">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700/50 text-xs uppercase tracking-wider text-slate-400 font-semibold">
            <th className="p-4">Room #</th>
            <th className="p-4">Block</th>
            <th className="p-4">Floor</th>
            <th className="p-4">Type</th>
            <th className="p-4">Occupancy</th>
            <th className="p-4">Rent</th>
            <th className="p-4">Amenities</th>
            <th className="p-4">Status</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <RoomTableRow key={room.id} room={room} onAllocate={onAllocate} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
