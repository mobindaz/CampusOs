import React, { useState } from 'react';
import { Building, Bed, Users } from 'lucide-react';
import { motion } from 'framer-motion';

import { useHostelBlocks } from '../hooks/useHostelBlocks';
import { useHostelRooms } from '../hooks/useHostelRooms';
import { useRoomAllocations } from '../hooks/useRoomAllocations';
import { useHostelStats } from '../hooks/useHostelStats';
import { useCreateHostelBlock } from '../hooks/useCreateHostelBlock';
import { useCreateHostelRoom } from '../hooks/useCreateHostelRoom';
import { useAllocateRoom } from '../hooks/useAllocateRoom';
import { useDeallocateRoom } from '../hooks/useDeallocateRoom';

import { HostelStats } from '../components/HostelStats';
import { RoomFilters } from '../components/RoomFilters';
import { RoomTable } from '../components/RoomTable';
import { AllocationsTable } from '../components/AllocationsTable';
import { ExportHostelMenu } from '../components/ExportHostelMenu';
import { HostelBlockModal } from '../components/HostelBlockModal';
import { HostelRoomModal } from '../components/HostelRoomModal';
import { AllocateRoomModal } from '../components/AllocateRoomModal';
import { Pagination } from '../../../components/shared/Pagination';

import { RoomType, RoomStatus, HostelRoom } from '../../../types/hostel.types';
import { HOSTEL_TYPE_LABELS } from '../../../types/hostel.types';

export const HostelListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rooms' | 'allocations' | 'blocks'>('rooms');

  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [blockId, setBlockId] = useState('');
  const [roomType, setRoomType] = useState<RoomType | ''>('');
  const [status, setStatus] = useState<RoomStatus | ''>('');
  const [hasAC, setHasAC] = useState<boolean | ''>('');
  const [roomPage, setRoomPage] = useState(1);
  const [allocPage, setAllocPage] = useState(1);

  // Queries
  const { data: stats, isLoading: statsLoading } = useHostelStats();
  const { data: blocks = [] } = useHostelBlocks();
  const { data: roomsData, isLoading: roomsLoading } = useHostelRooms({
    searchTerm, hostelBlockId: blockId, roomType: roomType || undefined,
    status: status || undefined, hasAC: hasAC === '' ? undefined : hasAC,
    pageNumber: roomPage, pageSize: 10
  });
  const { data: allocData, isLoading: allocLoading } = useRoomAllocations({
    searchTerm, blockId: blockId || undefined, pageNumber: allocPage, pageSize: 10
  });

  // Mutations
  const createBlock = useCreateHostelBlock();
  const createRoom = useCreateHostelRoom();
  const allocate = useAllocateRoom();
  const deallocate = useDeallocateRoom();

  // Modals state
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [allocModalRoom, setAllocModalRoom] = useState<HostelRoom | undefined>(undefined);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Hostel Management</h1>
          <p className="text-slate-400 mt-1">Manage blocks, rooms, and student allocations</p>
        </div>
        <div className="flex items-center gap-3">
          <ExportHostelMenu />
          {activeTab === 'blocks' && (
            <button onClick={() => setIsBlockModalOpen(true)} className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors">
              Add Block
            </button>
          )}
          {activeTab === 'rooms' && (
            <button onClick={() => setIsRoomModalOpen(true)} className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors">
              Add Room
            </button>
          )}
        </div>
      </div>

      {stats && <HostelStats stats={stats} isLoading={statsLoading} />}

      <div className="flex gap-4 border-b border-slate-700/50">
        {[
          { id: 'rooms', label: 'Rooms & Availability', icon: <Bed className="w-4 h-4" /> },
          { id: 'allocations', label: 'Student Allocations', icon: <Users className="w-4 h-4" /> },
          { id: 'blocks', label: 'Hostel Blocks', icon: <Building className="w-4 h-4" /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id 
                ? 'border-indigo-500 text-indigo-400' 
                : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-600'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === 'rooms' && (
          <div className="space-y-4">
            <RoomFilters
              searchTerm={searchTerm} setSearchTerm={setSearchTerm}
              blockId={blockId} setBlockId={setBlockId}
              roomType={roomType} setRoomType={setRoomType}
              status={status} setStatus={setStatus}
              hasAC={hasAC} setHasAC={setHasAC}
              blocks={blocks}
            />
            <RoomTable rooms={roomsData?.items || []} isLoading={roomsLoading} onAllocate={setAllocModalRoom} />
            {roomsData && roomsData.totalCount > 10 && (
              <Pagination currentPage={roomPage} totalPages={Math.ceil(roomsData.totalCount / 10)} onPageChange={setRoomPage} />
            )}
          </div>
        )}

        {activeTab === 'allocations' && (
          <div className="space-y-4">
            <AllocationsTable allocations={allocData?.items || []} isLoading={allocLoading} onVacate={(id) => {
              if (window.confirm('Are you sure you want to vacate this room?')) deallocate.mutate(id);
            }} />
            {allocData && allocData.totalCount > 10 && (
              <Pagination currentPage={allocPage} totalPages={Math.ceil(allocData.totalCount / 10)} onPageChange={setAllocPage} />
            )}
          </div>
        )}

        {activeTab === 'blocks' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {blocks.map(block => (
              <div key={block.id} className="bg-[#1E293B] border border-slate-700/50 rounded-xl p-5 shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{block.name}</h3>
                    <p className="text-sm text-slate-400">Code: {block.code}</p>
                  </div>
                  <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-xs rounded-md border border-indigo-500/20">
                    {HOSTEL_TYPE_LABELS[block.type]}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-slate-300">
                  <p><span className="text-slate-500">Warden:</span> {block.wardenName}</p>
                  <p><span className="text-slate-500">Phone:</span> {block.wardenPhone}</p>
                  <p><span className="text-slate-500">Email:</span> {block.wardenEmail}</p>
                  <div className="flex gap-4 mt-4 pt-4 border-t border-slate-700/50">
                    <div>
                      <p className="text-xs text-slate-500">Floors</p>
                      <p className="font-medium text-white">{block.totalFloors}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Capacity</p>
                      <p className="font-medium text-white">{block.totalCapacity} Beds</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Modals */}
      <HostelBlockModal
        isOpen={isBlockModalOpen}
        onClose={() => setIsBlockModalOpen(false)}
        onSubmit={(data) => {
          createBlock.mutate(data, { onSuccess: () => setIsBlockModalOpen(false) });
        }}
        isSubmitting={createBlock.isPending}
      />

      <HostelRoomModal
        isOpen={isRoomModalOpen}
        onClose={() => setIsRoomModalOpen(false)}
        blocks={blocks}
        onSubmit={(data) => {
          createRoom.mutate(data, { onSuccess: () => setIsRoomModalOpen(false) });
        }}
        isSubmitting={createRoom.isPending}
      />

      <AllocateRoomModal
        isOpen={!!allocModalRoom}
        onClose={() => setAllocModalRoom(undefined)}
        room={allocModalRoom}
        onSubmit={(data) => {
          allocate.mutate(data, { onSuccess: () => setAllocModalRoom(undefined) });
        }}
        isSubmitting={allocate.isPending}
      />
    </div>
  );
};
