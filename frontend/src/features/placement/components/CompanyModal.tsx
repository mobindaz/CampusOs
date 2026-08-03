import React from 'react';
import { useForm as useHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { companySchema, CompanyFormData } from '../schemas/placement.schema';
import { CompanyTier, COMPANY_TIER_LABELS } from '../../../types/placement.types';
import { useCreateCompany } from '../hooks/useCreateCompany';

interface CompanyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CompanyModal: React.FC<CompanyModalProps> = ({ isOpen, onClose }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useHookForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      tier: CompanyTier.Tier1
    }
  });

  const createMutation = useCreateCompany();

  if (!isOpen) return null;

  const onSubmit = (data: CompanyFormData) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        reset();
        onClose();
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-[#1E293B] w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-700 my-8">
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          <h2 className="text-xl font-semibold text-white">Add Partner Company</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1">Company Name *</label>
            <input {...register('name')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Logo URL</label>
            <input {...register('logoUrl')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Website URL</label>
            <input {...register('websiteUrl')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Industry *</label>
            <input {...register('industry')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            {errors.industry && <p className="mt-1 text-sm text-red-400">{errors.industry.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Company Tier *</label>
            <select {...register('tier', { valueAsNumber: true })} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none">
              {Object.entries(COMPANY_TIER_LABELS).map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mt-2 mb-2 border-b border-slate-700 pb-1">Contact Details</h3>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Contact Person *</label>
            <input {...register('contactPerson')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            {errors.contactPerson && <p className="mt-1 text-sm text-red-400">{errors.contactPerson.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Email *</label>
            <input type="email" {...register('contactEmail')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            {errors.contactEmail && <p className="mt-1 text-sm text-red-400">{errors.contactEmail.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Phone *</label>
            <input {...register('contactPhone')} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none" />
            {errors.contactPhone && <p className="mt-1 text-sm text-red-400">{errors.contactPhone.message}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-300 mb-1">About Company</label>
            <textarea {...register('about')} rows={3} className="w-full px-4 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none" />
          </div>

          <div className="md:col-span-2 flex justify-end gap-3 mt-4 pt-4 border-t border-slate-800">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 rounded-lg transition-colors">Cancel</button>
            <button type="submit" disabled={createMutation.isPending} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50">
              {createMutation.isPending ? 'Saving...' : 'Save Company'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
