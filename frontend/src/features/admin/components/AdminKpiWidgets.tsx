import React from 'react';
import { motion } from 'framer-motion';
import { Users, Activity, Lock, HardDrive, Cpu, Percent } from 'lucide-react';
import { useAdminDashboard } from '../hooks/useAdminDashboard';
import { cn } from '../../../lib/cn';

export const AdminKpiWidgets: React.FC = () => {
    const { data: dashboard, isLoading } = useAdminDashboard();

    if (isLoading || !dashboard) {
        return <div className="animate-pulse h-32 bg-slate-800 rounded-xl"></div>;
    }

    const metrics = [
        { title: 'Total Users', value: dashboard.totalUsers, icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
        { title: 'Active Sessions', value: dashboard.totalActiveSessions, icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
        { title: 'Locked Users', value: dashboard.lockedUsers, icon: Lock, color: 'text-rose-400', bg: 'bg-rose-400/10' },
        { title: 'Health Score', value: `${dashboard.systemHealthPercentage}%`, icon: Percent, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
        { title: 'Storage Used', value: `${dashboard.storageUsedMb} MB`, icon: HardDrive, color: 'text-amber-400', bg: 'bg-amber-400/10' },
        { title: 'CPU Usage', value: `${dashboard.cpuUsagePercentage}%`, icon: Cpu, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {metrics.map((m, i) => (
                <motion.div
                    key={m.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-[#1E293B] border border-slate-700/50 p-4 rounded-xl flex flex-col items-center justify-center text-center shadow-lg"
                >
                    <div className={cn("p-3 rounded-full mb-3", m.bg, m.color)}>
                        <m.icon className="w-6 h-6" />
                    </div>
                    <p className="text-sm text-slate-400 mb-1">{m.title}</p>
                    <h3 className="text-2xl font-bold text-white">{m.value}</h3>
                </motion.div>
            ))}
        </div>
    );
};
