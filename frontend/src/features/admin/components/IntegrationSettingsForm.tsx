import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { integrationSchema, IntegrationFormData } from '../schemas/admin.schema';

export const IntegrationSettingsForm: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<IntegrationFormData>({
        resolver: zodResolver(integrationSchema)
    });

    const onSubmit = (data: IntegrationFormData) => {
        console.log(data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">SMTP Host</label>
                    <input {...register('smtpHost')} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                    {errors.smtpHost && <p className="text-xs text-rose-400 mt-1">{errors.smtpHost.message}</p>}
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">SMTP Port</label>
                    <input type="number" {...register('smtpPort', { valueAsNumber: true })} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Payment Gateway Key</label>
                    <input type="password" {...register('paymentGatewayKey')} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">SMS Gateway URL</label>
                    <input {...register('smsGatewayApiUrl')} className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" />
                </div>
            </div>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                Save Integrations
            </button>
        </form>
    );
};
