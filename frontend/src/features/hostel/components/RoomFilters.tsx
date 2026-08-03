import React from 'react';
import { Search } from 'lucide-react';
import { RoomType, RoomStatus, HOSTEL_TYPE_LABELS, ROOM_TYPE_LABELS, ROOM_STATUS_LABELS } from '../../../types/hostel.types';

interface RoomFiltersProps {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  blockId: string;
  setBlockId: (v: string) => void;
  roomType: RoomType | '';
  setRoomType: (v: RoomType | '') => void;
  status: RoomStatus | '';
  setStatus: (v: RoomStatus | '') => void;
  hasAC: boolean | '';
  setHasAC: (v: boolean | '') => void;
  blocks: { id: string; name: string }[];
}

export const RoomFilters: React.FC<RoomFiltersProps> = ({
  searchTerm, setSearchTerm, blockId, setBlockId, roomType, setRoomType,
  status, setStatus, hasAC, setHasAC, blocks
}) => {
  return (
    <div className="bg-[#1E293B] p-4 rounded-xl border border-slate-700/50 mb-6 shadow-lg flex flex-col md:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search rooms..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[#0F172A] border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
        />
      </div>
      
      <select
        value={blockId}
        onChange={(e) => setBlockId(e.target.value)}
        className="bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
      >
        <option value="">All Blocks</option>
        {blocks.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>

      <select
        value={roomType}
        onChange={(e) => setRoomType(e.target.value ? Number(e.target.value) : '')}
        className="bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
      >
        <option value="">All Types</option>
        {Object.entries(ROOM_TYPE_LABELS).map(([k, v]) => (
          <option key={k} value={k}>{v}</option>
        ))}
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value ? Number(e.target.value) : '')}
        className="bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
      >
        <option value="">All Statuses</option>
        {Object.entries(ROOM_STATUS_LABELS).map(([k, v]) => (
          <option key={k} value={k}>{v}</option>
        ))}
      </select>

      <select
        value={hasAC === '' ? '' : hasAC ? 'true' : 'false'}
        onChange={(e) => setHasAC(e.target.value === '' ? '' : e.target.value === 'true')}
        className="bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
      >
        <option value="">AC / Non-AC</option>
        <option value="true">AC</option>
        <option value="false">Non-AC</option>
      </select>
    </div>
  );
};
