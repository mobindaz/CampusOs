import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { brandingSchema, BrandingFormData } from '../schemas/admin.schema';

export const BrandingSettingsForm: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<BrandingFormData>({
        resolver: zodResolver(brandingSchema)
    });

    const onSubmit = (data: BrandingFormData) => {
        console.log(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">College Name</label>
                    <input {...register('collegeName')} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                    {errors.collegeName && <p className="text-xs text-rose-400 mt-1">{errors.collegeName.message}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Tagline</label>
                    <input {...register('tagline')} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Primary Color (Hex)</label>
                    <div className="flex gap-2">
                        <input type="color" {...register('primaryColor')} className="h-9 w-12 rounded bg-slate-800 border border-slate-700" />
                        <input type="text" {...register('primaryColor')} className="flex-1 bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                    </div>
                    {errors.primaryColor && <p className="text-xs text-rose-400 mt-1">{errors.primaryColor.message}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Contact Email</label>
                    <input {...register('contactEmail')} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                </div>
            </div>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                Save Branding Settings
            </button>
        </form>
    );
};
