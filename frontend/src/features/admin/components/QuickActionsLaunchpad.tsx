import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Shield, Bell, Wrench, KeyRound, DownloadCloud } from 'lucide-react';
import { cn } from '../../../lib/cn';

export const QuickActionsLaunchpad: React.FC = () => {
    const actions = [
        { label: 'Add User', icon: UserPlus, color: 'hover:border-indigo-500 hover:text-indigo-400' },
        { label: 'Assign Role', icon: Shield, color: 'hover:border-cyan-500 hover:text-cyan-400' },
        { label: 'Broadcast', icon: Bell, color: 'hover:border-amber-500 hover:text-amber-400' },
        { label: 'Maintenance', icon: Wrench, color: 'hover:border-rose-500 hover:text-rose-400' },
        { label: 'Reset Pass', icon: KeyRound, color: 'hover:border-purple-500 hover:text-purple-400' },
        { label: 'Export Logs', icon: DownloadCloud, color: 'hover:border-emerald-500 hover:text-emerald-400' },
    ];

    return (
        <div className="bg-[#1E293B] rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {actions.map((action, i) => (
                    <motion.button
                        key={action.label}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={cn(
                            "flex flex-col items-center justify-center p-4 bg-slate-800/50 rounded-lg border border-slate-700 text-slate-300 transition-colors",
                            action.color
                        )}
                    >
                        <action.icon className="w-6 h-6 mb-2" />
                        <span className="text-xs font-medium">{action.label}</span>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};
