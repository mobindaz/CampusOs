import React from 'react';
import { useForm } from 'react-form-hooks'; // Assuming a standard approach or react-hook-form
import { useForm as useHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createHostelBlockSchema, CreateHostelBlockFormValues } from '../schemas/hostel.schema';
import { HostelType, HOSTEL_TYPE_LABELS } from '../../../types/hostel.types';
import { Modal } from '../../../components/shared/Modal';

interface HostelBlockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateHostelBlockFormValues) => void;
  isSubmitting: boolean;
}

export const HostelBlockModal: React.FC<HostelBlockModalProps> = ({ isOpen, onClose, onSubmit, isSubmitting }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useHookForm<CreateHostelBlockFormValues>({
    resolver: zodResolver(createHostelBlockSchema),
    defaultValues: {
      type: HostelType.BoysHostel,
      totalFloors: 1,
      totalCapacity: 10,
    }
  });

  const handleFormSubmit = (data: CreateHostelBlockFormValues) => {
    onSubmit(data);
    reset();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Hostel Block">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
            <input {...register('name')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Code</label>
            <input {...register('code')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.code && <p className="text-red-400 text-xs mt-1">{errors.code.message}</p>}
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1">Type</label>
            <select {...register('type', { valueAsNumber: true })} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none">
              {Object.entries(HOSTEL_TYPE_LABELS).map(([k, v]) => (
                <option key={k} value={Number(k)}>{v}</option>
              ))}
            </select>
            {errors.type && <p className="text-red-400 text-xs mt-1">{errors.type.message}</p>}
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1">Warden Name</label>
            <input {...register('wardenName')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.wardenName && <p className="text-red-400 text-xs mt-1">{errors.wardenName.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Warden Phone</label>
            <input {...register('wardenPhone')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.wardenPhone && <p className="text-red-400 text-xs mt-1">{errors.wardenPhone.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Warden Email</label>
            <input {...register('wardenEmail')} type="email" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.wardenEmail && <p className="text-red-400 text-xs mt-1">{errors.wardenEmail.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Total Floors</label>
            <input {...register('totalFloors', { valueAsNumber: true })} type="number" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.totalFloors && <p className="text-red-400 text-xs mt-1">{errors.totalFloors.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Total Capacity</label>
            <input {...register('totalCapacity', { valueAsNumber: true })} type="number" className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-indigo-500 focus:outline-none" />
            {errors.totalCapacity && <p className="text-red-400 text-xs mt-1">{errors.totalCapacity.message}</p>}
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors">Cancel</button>
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 text-sm bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors disabled:opacity-50">
            {isSubmitting ? 'Saving...' : 'Save Block'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
