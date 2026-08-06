import React, { useState } from 'react';
import { Shield, Plus, Copy, Edit2, Trash2, CheckCircle2, Lock, Check } from 'lucide-react';
import { PermissionGuard } from '../../../components/shared/PermissionGuard';

export const RoleManagementPage: React.FC = () => {
  const [roles, setRoles] = useState([
    { id: '1', name: 'Super Admin', description: 'Full universal access', isSystem: true, isActive: true, usersCount: 2, permsCount: 140 },
    { id: '2', name: 'Principal', description: 'Institution wide executive management', isSystem: true, isActive: true, usersCount: 1, permsCount: 120 },
    { id: '3', name: 'HOD', description: 'Department head control', isSystem: false, isActive: true, usersCount: 8, permsCount: 75 },
    { id: '4', name: 'Teacher', description: 'Faculty attendance and grade management', isSystem: false, isActive: true, usersCount: 65, permsCount: 45 },
    { id: '5', name: 'Student', description: 'Self profile and student portal access', isSystem: false, isActive: true, usersCount: 1200, permsCount: 20 },
    { id: '6', name: 'Exam Cell', description: 'Custom role for exam administration', isSystem: false, isActive: true, usersCount: 4, permsCount: 30 },
  ]);

  const [selectedRole, setSelectedRole] = useState(roles[2]);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Shield className="w-7 h-7 text-indigo-400" /> Dynamic Role & Permission Matrix
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Create, edit, clone, or disable unlimited custom roles and assign page and button-level permissions.
          </p>
        </div>

        <PermissionGuard permission="Roles.Create">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/20 transition-all">
            <Plus className="w-4 h-4" /> Create Custom Role
          </button>
        </PermissionGuard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Roles List */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1">Institutional Roles ({roles.length})</h3>
          {roles.map((role) => (
            <div
              key={role.id}
              onClick={() => setSelectedRole(role)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                selectedRole.id === role.id
                  ? 'bg-indigo-600/15 border-indigo-500/50 shadow-md shadow-indigo-500/10'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-100 text-sm flex items-center gap-2">
                  {role.name}
                  {role.isSystem && <Lock className="w-3 h-3 text-amber-400" title="System Role" />}
                </span>
                <span className="text-xs text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2 py-0.5 rounded-full font-medium">
                  {role.usersCount} Users
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 line-clamp-1">{role.description}</p>
            </div>
          ))}
        </div>

        {/* Permission Matrix Detail */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                {selectedRole.name} Permissions
              </h2>
              <p className="text-xs text-slate-400">{selectedRole.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs flex items-center gap-1.5 transition-colors">
                <Shield className="w-3.5 h-3.5 text-emerald-400" /> Assign Users
              </button>
              <button className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs flex items-center gap-1.5 transition-colors">
                <Copy className="w-3.5 h-3.5 text-cyan-400" /> Clone Role
              </button>
              <button className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs flex items-center gap-1.5 transition-colors">
                <Edit2 className="w-3.5 h-3.5 text-indigo-400" /> Edit
              </button>
            </div>
          </div>

          {/* Module Permission Matrix Grid */}
          <div className="space-y-4">
            {['Students', 'Faculty', 'Attendance', 'Exams & Marks', 'Fees & Finance', 'Transfer Certificate', 'Reports & Dashboards', 'Menus & Navigation'].map((moduleName) => (
              <div key={moduleName} className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl space-y-3">
                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{moduleName} Granular Permissions</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {['View Page', 'Create', 'Edit', 'Delete', 'Import Excel', 'Export PDF', 'Approve', 'Reject', 'Print', 'Button Action'].map((action) => (
                    <label key={action} className="flex items-center gap-2 p-2 bg-slate-900 border border-slate-800 rounded-lg cursor-pointer hover:border-slate-700">
                      <input type="checkbox" defaultChecked className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-950" />
                      <span className="text-slate-300">{action}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
