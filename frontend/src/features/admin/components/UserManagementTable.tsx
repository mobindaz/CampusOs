import React, { useState } from 'react';
import { useSystemUsers } from '../hooks/useSystemUsers';
import { useLockUser } from '../hooks/useLockUser';
import { MoreVertical, Lock, Unlock, Key, Shield } from 'lucide-react';
import { cn } from '../../../lib/cn';

export const UserManagementTable: React.FC = () => {
    const [page, setPage] = useState(1);
    const { data, isLoading } = useSystemUsers({ page, pageSize: 10 });
    const lockUser = useLockUser();

    if (isLoading) return <div className="animate-pulse h-96 bg-slate-800 rounded-xl" />;

    return (
        <div className="bg-[#1E293B] rounded-xl border border-slate-700/50 overflow-hidden">
            <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">System Users</h3>
                <input 
                    type="text" 
                    placeholder="Search users..." 
                    className="bg-slate-800 border border-slate-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500"
                />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                    <thead className="bg-slate-800/50 text-slate-400 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4 font-medium">User</th>
                            <th className="px-6 py-4 font-medium">Role</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Last Login</th>
                            <th className="px-6 py-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50">
                        {data?.items.map(user => (
                            <tr key={user.id} className="hover:bg-slate-800/20 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                                            {user.fullName.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-medium text-white">{user.fullName}</p>
                                            <p className="text-xs text-slate-400">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-slate-800 text-slate-300 border border-slate-700 px-2.5 py-1 rounded-md text-xs">
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "px-2.5 py-1 rounded-full text-xs font-medium border",
                                        user.isLockedOut 
                                            ? "bg-rose-500/10 text-rose-400 border-rose-500/20" 
                                            : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                    )}>
                                        {user.isLockedOut ? 'Locked' : 'Active'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-400 text-xs">
                                    {new Date(user.lastLoginAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 text-slate-400 hover:text-white transition-colors" title="Change Role">
                                            <Shield className="w-4 h-4" />
                                        </button>
                                        <button className="p-1.5 text-slate-400 hover:text-white transition-colors" title="Reset Password">
                                            <Key className="w-4 h-4" />
                                        </button>
                                        <button 
                                            onClick={() => lockUser.mutate({ userId: user.id, unlock: user.isLockedOut, reason: 'Admin action' })}
                                            className={cn("p-1.5 transition-colors", user.isLockedOut ? "text-emerald-400 hover:text-emerald-300" : "text-rose-400 hover:text-rose-300")}
                                            title={user.isLockedOut ? "Unlock User" : "Lock User"}
                                        >
                                            {user.isLockedOut ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
