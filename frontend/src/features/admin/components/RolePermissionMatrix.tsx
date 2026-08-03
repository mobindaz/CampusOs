import React, { useState, useEffect } from 'react';
import { useRoleMatrix } from '../hooks/useRoleMatrix';
import { useUpdateRolePermissions } from '../hooks/useUpdateRolePermissions';
import { Save } from 'lucide-react';
import { cn } from '../../../lib/cn';

export const RolePermissionMatrix: React.FC = () => {
    const { data, isLoading } = useRoleMatrix();
    const updatePermissions = useUpdateRolePermissions();
    const [localMatrix, setLocalMatrix] = useState<Record<string, string[]>>({});

    useEffect(() => {
        if (data) setLocalMatrix(data.matrix);
    }, [data]);

    if (isLoading || !data) return <div className="h-96 animate-pulse bg-slate-800 rounded-xl" />;

    const handleToggle = (roleName: string, permissionName: string) => {
        setLocalMatrix(prev => {
            const rolePerms = prev[roleName] || [];
            const newPerms = rolePerms.includes(permissionName)
                ? rolePerms.filter(p => p !== permissionName)
                : [...rolePerms, permissionName];
            return { ...prev, [roleName]: newPerms };
        });
    };

    const handleSave = (roleName: string) => {
        updatePermissions.mutate({ roleName, permissionNames: localMatrix[roleName] || [] });
    };

    return (
        <div className="bg-[#1E293B] rounded-xl border border-slate-700/50 overflow-hidden">
            <div className="p-6 border-b border-slate-700/50">
                <h3 className="text-lg font-semibold text-white">Role & Permission Matrix</h3>
                <p className="text-sm text-slate-400 mt-1">Configure granular access control across the system.</p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                    <thead className="bg-slate-800/50 text-slate-400 text-xs">
                        <tr>
                            <th className="px-6 py-4 font-medium min-w-[200px]">Permission</th>
                            {data.roles.map(role => (
                                <th key={role.roleId} className="px-6 py-4 font-medium text-center">
                                    <div className="flex flex-col items-center">
                                        <span>{role.roleName}</span>
                                        <button 
                                            onClick={() => handleSave(role.roleName)}
                                            className="mt-2 text-xs flex items-center gap-1 bg-indigo-500/20 text-indigo-400 px-2 py-1 rounded hover:bg-indigo-500/30 transition-colors"
                                        >
                                            <Save className="w-3 h-3" /> Save
                                        </button>
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50">
                        {data.permissions.map(perm => (
                            <tr key={perm.permissionId} className="hover:bg-slate-800/20 transition-colors">
                                <td className="px-6 py-4">
                                    <p className="font-medium text-white">{perm.permissionName}</p>
                                    <p className="text-xs text-slate-500">{perm.description}</p>
                                </td>
                                {data.roles.map(role => (
                                    <td key={`${role.roleId}-${perm.permissionId}`} className="px-6 py-4 text-center">
                                        <label className="flex items-center justify-center cursor-pointer">
                                            <input 
                                                type="checkbox" 
                                                className="sr-only"
                                                checked={(localMatrix[role.roleName] || []).includes(perm.permissionName)}
                                                onChange={() => handleToggle(role.roleName, perm.permissionName)}
                                            />
                                            <div className={cn(
                                                "w-5 h-5 rounded flex items-center justify-center border transition-colors",
                                                (localMatrix[role.roleName] || []).includes(perm.permissionName)
                                                    ? "bg-indigo-500 border-indigo-500"
                                                    : "bg-slate-800 border-slate-600"
                                            )}>
                                                {(localMatrix[role.roleName] || []).includes(perm.permissionName) && (
                                                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </div>
                                        </label>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
