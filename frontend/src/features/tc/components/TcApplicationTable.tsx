import React from 'react';
import { TCApplication, getTCStatusColor, TC_STATUS_LABELS } from '../../../types/tc.types';
import { Badge } from '../../../components/shared/Badge';
import { Link } from 'react-router-dom';

export function TcApplicationTable({ applications = [] }: { applications: TCApplication[] }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left text-sm text-slate-400">
        <thead className="text-xs text-slate-300 uppercase bg-[#0F172A] border-b border-white/10">
          <tr>
            <th className="px-6 py-3">Certificate / App #</th>
            <th className="px-6 py-3">Student Name</th>
            <th className="px-6 py-3">Department</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Clearance Progress</th>
            <th className="px-6 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => {
            const clearedCount = app.stages ? app.stages.filter(s => s.status === 2).length : 0;
            const totalStages = app.stages ? app.stages.length : 1;
            const progress = Math.round((clearedCount / Math.max(1, totalStages)) * 100);

            return (
              <tr key={app.id} className="border-b border-white/5 bg-[#1E293B] hover:bg-white/[0.02]">
                <td className="px-6 py-4 font-mono text-white">{app.certificateNumber || app.id.substring(0, 8)}</td>
                <td className="px-6 py-4 font-medium text-white">{app.studentName}</td>
                <td className="px-6 py-4">{app.departmentName}</td>
                <td className="px-6 py-4">
                  <Badge variant="custom" className={getTCStatusColor(app.status)}>
                    {TC_STATUS_LABELS[app.status] || 'Applied'}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-white/5">
                      <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">{progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Link to={`/tc/${app.id}`} className="text-indigo-400 hover:text-indigo-300 font-medium hover:underline text-xs">
                    Manage
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
