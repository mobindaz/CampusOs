import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Wind, Droplets, Bed, Users } from 'lucide-react';
import { useHostelRoom } from '../hooks/useHostelRooms';
import { ROOM_TYPE_LABELS, ROOM_STATUS_LABELS, getRoomStatusColor } from '../../../types/hostel.types';

export const HostelRoomDetailPage: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const { data: room, isLoading } = useHostelRoom(roomId || '');

  if (isLoading) {
    return <div className="p-6 text-white">Loading room details...</div>;
  }

  if (!room) {
    return <div className="p-6 text-white">Room not found.</div>;
  }

  const beds = Array.from({ length: room.capacity }, (_, i) => i + 1);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to Rooms
      </button>

      <div className="bg-[#1E293B] border border-slate-700/50 rounded-xl p-6 shadow-lg">
        <div className="flex justify-between items-start mb-6 pb-6 border-b border-slate-700/50">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Room {room.roomNumber}</h1>
            <p className="text-slate-400 text-sm">{room.blockName} • Floor {room.floor}</p>
          </div>
          <span className={`px-3 py-1 text-sm rounded-full border ${getRoomStatusColor(room.status)}`}>
            {ROOM_STATUS_LABELS[room.status]}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Type</span>
                <span className="text-white font-medium">{ROOM_TYPE_LABELS[room.type]}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Rent</span>
                <span className="text-white font-medium">${room.monthlyRent}/month</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Capacity</span>
                <span className="text-white font-medium">{room.capacity} Beds</span>
              </div>
            </div>

            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mt-6 pt-6 border-t border-slate-700/50">Amenities</h3>
            <div className="flex gap-4">
              {room.hasAC && <div className="flex items-center gap-2 text-sm text-cyan-400"><Wind className="w-4 h-4" /> AC</div>}
              {room.hasAttachedBath && <div className="flex items-center gap-2 text-sm text-blue-400"><Droplets className="w-4 h-4" /> Attached Bath</div>}
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Bed Layout</h3>
            <div className="grid grid-cols-2 gap-4">
              {beds.map((bedNo) => {
                const isOccupied = bedNo <= room.occupiedBeds;
                return (
                  <div key={bedNo} className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${
                    isOccupied 
                      ? 'bg-indigo-500/10 border-indigo-500/30' 
                      : 'bg-[#0F172A] border-slate-700/50 hover:border-slate-600'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${isOccupied ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400'}`}>
                        {isOccupied ? <Users className="w-5 h-5" /> : <Bed className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Bed {bedNo}</p>
                        <p className="text-xs text-slate-400">{isOccupied ? 'Occupied' : 'Available'}</p>
                      </div>
                    </div>
                    {!isOccupied && (
                      <button className="px-3 py-1 text-xs bg-indigo-500 hover:bg-indigo-600 text-white rounded-md transition-colors">
                        Allocate
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
