import React from 'react';
import { Wind, Droplets } from 'lucide-react';
import { HostelRoom, ROOM_TYPE_LABELS, ROOM_STATUS_LABELS, getRoomStatusColor, RoomStatus } from '../../../types/hostel.types';

interface RoomTableRowProps {
  room: HostelRoom;
  onAllocate: (room: HostelRoom) => void;
}

export const RoomTableRow: React.FC<RoomTableRowProps> = ({ room, onAllocate }) => {
  const progressPercentage = (room.occupiedBeds / room.capacity) * 100;
  
  return (
    <tr className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
      <td className="p-4 text-sm font-medium text-white">{room.roomNumber}</td>
      <td className="p-4 text-sm text-slate-300">{room.blockName}</td>
      <td className="p-4 text-sm text-slate-300">Floor {room.floor}</td>
      <td className="p-4">
        <span className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded-md">
          {ROOM_TYPE_LABELS[room.type]}
        </span>
      </td>
      <td className="p-4 min-w-[120px]">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
          <span>{room.occupiedBeds} / {room.capacity} Beds</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-1.5">
          <div 
            className={`h-1.5 rounded-full ${progressPercentage === 100 ? 'bg-red-500' : 'bg-indigo-500'}`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </td>
      <td className="p-4 text-sm text-slate-300">${room.monthlyRent}/mo</td>
      <td className="p-4">
        <div className="flex gap-2 text-slate-400">
          {room.hasAC && <span title="AC"><Wind className="w-4 h-4 text-cyan-400" /></span>}
          {room.hasAttachedBath && <span title="Attached Bath"><Droplets className="w-4 h-4 text-blue-400" /></span>}
        </div>
      </td>
      <td className="p-4">
        <span className={`px-2 py-1 text-xs rounded-md border ${getRoomStatusColor(room.status)}`}>
          {ROOM_STATUS_LABELS[room.status]}
        </span>
      </td>
      <td className="p-4">
        <button
          onClick={() => onAllocate(room)}
          disabled={room.status === RoomStatus.FullyOccupied || room.status === RoomStatus.UnderMaintenance}
          className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-700 disabled:text-slate-500 text-white text-xs font-medium rounded-lg transition-colors"
        >
          Allocate
        </button>
      </td>
    </tr>
  );
};
