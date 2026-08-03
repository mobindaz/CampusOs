import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { securitySchema, SecurityFormData } from '../schemas/admin.schema';

export const SecuritySettingsForm: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<SecurityFormData>({
        resolver: zodResolver(securitySchema)
    });

    const onSubmit = (data: SecurityFormData) => {
        console.log(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Min Password Length</label>
                    <input type="number" {...register('minPasswordLength', { valueAsNumber: true })} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                    {errors.minPasswordLength && <p className="text-xs text-rose-400 mt-1">{errors.minPasswordLength.message}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Max Failed Logins</label>
                    <input type="number" {...register('maxFailedLogins', { valueAsNumber: true })} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Session Timeout (Minutes)</label>
                    <input type="number" {...register('sessionTimeoutMinutes', { valueAsNumber: true })} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                </div>
                <div className="flex items-center mt-6">
                    <input type="checkbox" id="require2FA" {...register('require2FA')} className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-900" />
                    <label htmlFor="require2FA" className="ml-2 text-sm font-medium text-slate-300">Require 2FA for all users</label>
                </div>
            </div>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                Save Security Settings
            </button>
        </form>
    );
};
