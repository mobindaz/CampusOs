import React from 'react';
import { motion } from 'framer-motion';
import { useSystemHealth } from '../hooks/useSystemHealth';
import { Activity, Cpu, Database, HardDrive, Clock } from 'lucide-react';
import { cn } from '../../../lib/cn';

export const SystemHealthWidget: React.FC = () => {
    const { data: health, isLoading } = useSystemHealth();

    if (isLoading || !health) return <div className="h-64 animate-pulse bg-slate-800 rounded-xl" />;

    const getStatusColor = (status: string) => {
        if (status === 'Healthy') return 'text-emerald-400 bg-emerald-400/10 border-emerald-500/20';
        if (status === 'Degraded') return 'text-amber-400 bg-amber-400/10 border-amber-500/20';
        return 'text-rose-400 bg-rose-400/10 border-rose-500/20';
    };

    const getPercentageColor = (val: number) => {
        if (val < 60) return 'bg-emerald-500';
        if (val < 85) return 'bg-amber-500';
        return 'bg-rose-500';
    };

    return (
        <div className="bg-[#1E293B] rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-cyan-400" />
                    System Health
                </h3>
                <span className={cn("px-3 py-1 rounded-full text-xs font-medium border", getStatusColor(health.systemStatus))}>
                    {health.systemStatus}
                </span>
            </div>

            <div className="space-y-6">
                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300 flex items-center gap-2"><Cpu className="w-4 h-4"/> CPU Usage</span>
                        <span className="text-white font-medium">{health.cpuUsagePercentage}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }} 
                            animate={{ width: `${health.cpuUsagePercentage}%` }} 
                            className={cn("h-full rounded-full", getPercentageColor(health.cpuUsagePercentage))}
                        />
                    </div>
                </div>

                <div>
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300 flex items-center gap-2"><HardDrive className="w-4 h-4"/> Memory Usage</span>
                        <span className="text-white font-medium">{health.memoryUsagePercentage}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }} 
                            animate={{ width: `${health.memoryUsagePercentage}%` }} 
                            className={cn("h-full rounded-full", getPercentageColor(health.memoryUsagePercentage))}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                        <Database className="w-5 h-5 text-indigo-400 mb-2" />
                        <p className="text-xs text-slate-400">DB Response</p>
                        <p className="text-lg font-semibold text-white">{health.databaseResponseTimeMs}ms</p>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                        <Clock className="w-5 h-5 text-indigo-400 mb-2" />
                        <p className="text-xs text-slate-400">System Uptime</p>
                        <p className="text-lg font-semibold text-white">{health.uptimeDays} Days</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
