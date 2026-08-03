import React from 'react';
import { motion } from 'framer-motion';
import { useAdminDashboard } from '../hooks/useAdminDashboard';
import { AuditSeverity } from '../../../types/admin.types';
import { cn } from '../../../lib/cn';
import { formatDistanceToNow } from 'date-fns';

export const RecentActivityStream: React.FC = () => {
    const { data, isLoading } = useAdminDashboard();

    if (isLoading || !data) return <div className="h-64 animate-pulse bg-slate-800 rounded-xl" />;

    return (
        <div className="bg-[#1E293B] rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity Stream</h3>
            <div className="space-y-4">
                {data.recentActivities.map((log, i) => {
                    const isCritical = log.severity === AuditSeverity.Critical;
                    const isWarning = log.severity === AuditSeverity.Warning;
                    const color = isCritical ? 'bg-rose-500' : isWarning ? 'bg-amber-500' : 'bg-blue-500';

                    return (
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={log.id} 
                            className="flex gap-4 relative"
                        >
                            <div className="flex flex-col items-center">
                                <div className={cn("w-3 h-3 rounded-full mt-1.5", color)} />
                                {i !== data.recentActivities.length - 1 && (
                                    <div className="w-0.5 h-full bg-slate-700 mt-2" />
                                )}
                            </div>
                            <div className="flex-1 pb-4">
                                <p className="text-sm text-white font-medium">{log.action}</p>
                                <p className="text-xs text-slate-400 mt-1">
                                    {log.userName} • {log.entityName}
                                </p>
                                <p className="text-xs text-slate-500 mt-1">
                                    {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                                </p>
                            </div>
                        </motion.div>
                    );
                })}
                {data.recentActivities.length === 0 && (
                    <div className="text-center text-slate-500 py-8">No recent activity</div>
                )}
            </div>
        </div>
    );
};
