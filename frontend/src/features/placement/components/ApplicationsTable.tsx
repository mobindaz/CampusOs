import React from 'react';
import { StudentPlacementApplication, getApplicationStatusColor, APPLICATION_STATUS_LABELS } from '../../../types/placement.types';
import { ExternalLink, Edit2 } from 'lucide-react';

interface ApplicationsTableProps {
  applications: StudentPlacementApplication[];
  isLoading: boolean;
  onUpdateStatus?: (application: StudentPlacementApplication) => void;
}

export const ApplicationsTable: React.FC<ApplicationsTableProps> = ({ applications, isLoading, onUpdateStatus }) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-[#1E293B] h-16 rounded-xl border border-slate-800/50 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!applications?.length) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800/50 p-12 text-center text-slate-400">
        No applications found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-[#1E293B] rounded-xl border border-slate-800/50">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="bg-[#0F172A] text-slate-400 uppercase text-xs border-b border-slate-800">
          <tr>
            <th className="px-6 py-4 font-semibold rounded-tl-xl">Student Details</th>
            <th className="px-6 py-4 font-semibold">Drive & Company</th>
            <th className="px-6 py-4 font-semibold">CGPA</th>
            <th className="px-6 py-4 font-semibold">Status</th>
            <th className="px-6 py-4 font-semibold text-right rounded-tr-xl">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {applications.map((app) => (
            <tr key={app.id} className="hover:bg-slate-800/50 transition-colors">
              <td className="px-6 py-4">
                <div className="font-medium text-white">{app.studentName}</div>
                <div className="text-xs text-slate-500">{app.studentBranch}</div>
              </td>
              <td className="px-6 py-4">
                <div className="font-medium text-white">{app.placementDrive?.jobRole}</div>
                <div className="text-xs text-slate-500">{app.placementDrive?.company?.name}</div>
              </td>
              <td className="px-6 py-4">{app.studentCgpa}</td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getApplicationStatusColor(app.status)}`}>
                  {APPLICATION_STATUS_LABELS[app.status]}
                </span>
                {app.offeredCtcLpa && (
                  <div className="text-xs text-emerald-400 mt-1">{app.offeredCtcLpa} LPA</div>
                )}
              </td>
              <td className="px-6 py-4 flex items-center justify-end gap-2">
                <a 
                  href={app.resumeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                  title="View Resume"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                {onUpdateStatus && (
                  <button 
                    onClick={() => onUpdateStatus(app)}
                    className="p-2 text-indigo-400 hover:text-white hover:bg-indigo-600/20 rounded-lg transition-colors"
                    title="Update Status"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
