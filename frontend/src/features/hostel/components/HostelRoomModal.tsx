import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createHostelRoomSchema, CreateHostelRoomFormValues } from '../schemas/hostel.schema';
import { RoomType, ROOM_TYPE_LABELS, HostelBlock } from '../../../types/hostel.types';
import { Modal } from '../../../components/shared/Modal';

interface HostelRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateHostelRoomFormValues) => void;
  isSubmitting: boolean;
  blocks: HostelBlock[];
}

export const HostelRoomModal: React.FC<HostelRoomModalProps> = ({ isOpen, onClose, onSubmit, isSubmitting, blocks }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateHostelRoomFormValues>({
    resolver: zodResolver(createHostelRoomSchema),
    defaultValues: {
      type: RoomType.Single,
      floor: 1,
      capacity: 1,
      monthlyRent: 0,
      hasAC: false,
      hasAttachedBath: false,
    }
  });

  const handleFormSubmit = (data: CreateHostelRoomFormValues) => {
    onSubmit(data);
    reset();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Hostel Room">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1">Block</label>
            <select {...register('blockId')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none">
              <option value="">Select Block...</option>
              {blocks.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
            {errors.blockId && <p className="text-red-400 text-xs mt-1">{errors.blockId.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Room Number</label>
            <input {...register('roomNumber')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.roomNumber && <p className="text-red-400 text-xs mt-1">{errors.roomNumber.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Floor</label>
            <input {...register('floor', { valueAsNumber: true })} type="number" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.floor && <p className="text-red-400 text-xs mt-1">{errors.floor.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Type</label>
            <select {...register('type', { valueAsNumber: true })} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none">
              {Object.entries(ROOM_TYPE_LABELS).map(([k, v]) => (
                <option key={k} value={Number(k)}>{v}</option>
              ))}
            </select>
            {errors.type && <p className="text-red-400 text-xs mt-1">{errors.type.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Capacity</label>
            <input {...register('capacity', { valueAsNumber: true })} type="number" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.capacity && <p className="text-red-400 text-xs mt-1">{errors.capacity.message}</p>}
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1">Monthly Rent ($)</label>
            <input {...register('monthlyRent', { valueAsNumber: true })} type="number" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.monthlyRent && <p className="text-red-400 text-xs mt-1">{errors.monthlyRent.message}</p>}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input type="checkbox" {...register('hasAC')} id="hasAC" className="rounded border-slate-700 bg-slate-800 text-indigo-500 focus:ring-indigo-500" />
            <label htmlFor="hasAC" className="text-sm text-slate-300">Air Conditioned</label>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input type="checkbox" {...register('hasAttachedBath')} id="hasAttachedBath" className="rounded border-slate-700 bg-slate-800 text-indigo-500 focus:ring-indigo-500" />
            <label htmlFor="hasAttachedBath" className="text-sm text-slate-300">Attached Bathroom</label>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors">Cancel</button>
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors disabled:opacity-50">
            {isSubmitting ? 'Saving...' : 'Save Room'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
