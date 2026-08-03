import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { allocateRoomSchema, AllocateRoomFormValues } from '../schemas/hostel.schema';
import { HostelRoom } from '../../../types/hostel.types';
import { Modal } from '../../../components/shared/Modal';

interface AllocateRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AllocateRoomFormValues) => void;
  isSubmitting: boolean;
  room?: HostelRoom;
}

export const AllocateRoomModal: React.FC<AllocateRoomModalProps> = ({ isOpen, onClose, onSubmit, isSubmitting, room }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<AllocateRoomFormValues>({
    resolver: zodResolver(allocateRoomSchema),
    defaultValues: {
      roomId: room?.id || '',
      bedNumber: 1,
      rentAmount: room?.monthlyRent || 0,
      feePaid: false,
    }
  });

  const handleFormSubmit = (data: AllocateRoomFormValues) => {
    onSubmit(data);
    reset();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Allocate Room ${room?.roomNumber || ''}`}>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <input type="hidden" {...register('roomId')} value={room?.id || ''} />
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Student ID (UUID)</label>
          <input {...register('studentId')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" placeholder="e.g. 123e4567-e89b-12d3..." />
          {errors.studentId && <p className="text-red-400 text-xs mt-1">{errors.studentId.message}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Bed Number</label>
            <input {...register('bedNumber', { valueAsNumber: true })} type="number" min={1} max={room?.capacity || 10} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.bedNumber && <p className="text-red-400 text-xs mt-1">{errors.bedNumber.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Rent Amount</label>
            <input {...register('rentAmount', { valueAsNumber: true })} type="number" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.rentAmount && <p className="text-red-400 text-xs mt-1">{errors.rentAmount.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Allocated Date</label>
            <input {...register('allocatedDate')} type="date" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.allocatedDate && <p className="text-red-400 text-xs mt-1">{errors.allocatedDate.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Valid Until</label>
            <input {...register('validUntil')} type="date" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.validUntil && <p className="text-red-400 text-xs mt-1">{errors.validUntil.message}</p>}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <input type="checkbox" {...register('feePaid')} id="feePaid" className="rounded border-slate-700 bg-slate-800 text-indigo-500 focus:ring-indigo-500" />
          <label htmlFor="feePaid" className="text-sm text-slate-300">Initial Fee Paid</label>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors">Cancel</button>
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors disabled:opacity-50">
            {isSubmitting ? 'Allocating...' : 'Allocate Bed'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
