import React, { useState } from 'react';
import { Menu, Plus, Eye, EyeOff, MoveUp, MoveDown, Layers, Shield } from 'lucide-react';
import { PermissionGuard } from '../../../components/shared/PermissionGuard';

export const MenuManagementPage: React.FC = () => {
  const [menuItems, setMenuItems] = useState([
    { id: '1', title: 'Dashboard & Reports', route: '/reports', icon: 'BarChart2', sortOrder: 1, isHidden: false, roles: ['All'] },
    { id: '2', title: 'Students', route: '/students', icon: 'GraduationCap', sortOrder: 2, isHidden: false, roles: ['Admin', 'HOD', 'Teacher'] },
    { id: '3', title: 'Faculty & Teachers', route: '/teachers', icon: 'Users', sortOrder: 3, isHidden: false, roles: ['Admin', 'Principal'] },
    { id: '4', title: 'Attendance', route: '/attendance', icon: 'Calendar', sortOrder: 4, isHidden: false, roles: ['Teacher', 'Student', 'HOD'] },
    { id: '5', title: 'Exams & Marks', route: '/exams', icon: 'FileText', sortOrder: 5, isHidden: false, roles: ['Exam Cell', 'Teacher', 'Student'] },
    { id: '6', title: 'Fees & Invoices', route: '/fees', icon: 'DollarSign', sortOrder: 6, isHidden: false, roles: ['Accountant', 'Student', 'Admin'] },
    { id: '7', title: 'Transfer Certificate', route: '/tc', icon: 'FileCheck', sortOrder: 7, isHidden: false, roles: ['Admin', 'Principal', 'Student'] },
  ]);

  const toggleVisibility = (id: string) => {
    setMenuItems(menuItems.map(item => item.id === id ? { ...item, isHidden: !item.isHidden } : item));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Menu className="w-7 h-7 text-indigo-400" /> Dynamic Navigation Menu Access Manager
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure parent/child menu trees, routes, icons, ordering, and visibility per role.
          </p>
        </div>

        <PermissionGuard permission="Admin.Settings">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/20 transition-all">
            <Plus className="w-4 h-4" /> Add Menu Item
          </button>
        </PermissionGuard>
      </div>

      {/* Menu Table Tree */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-950/80 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
            <tr>
              <th className="px-6 py-4">Order</th>
              <th className="px-6 py-4">Menu Title</th>
              <th className="px-6 py-4">Route Path</th>
              <th className="px-6 py-4">Visible Roles</th>
              <th className="px-6 py-4">Visibility</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {menuItems.map((item) => (
              <tr key={item.id} className="hover:bg-slate-850/50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-slate-500">#{item.sortOrder}</td>
                <td className="px-6 py-4 font-bold text-slate-100 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-400" /> {item.title}
                </td>
                <td className="px-6 py-4 font-mono text-xs text-cyan-400">{item.route}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {item.roles.map(r => (
                      <span key={r} className="text-xs px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700">{r}</span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {item.isHidden ? (
                    <span className="text-xs text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                      <EyeOff className="w-3 h-3" /> Hidden
                    </span>
                  ) : (
                    <span className="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                      <Eye className="w-3 h-3" /> Visible
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => toggleVisibility(item.id)} className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-lg">
                    {item.isHidden ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-amber-400" />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
