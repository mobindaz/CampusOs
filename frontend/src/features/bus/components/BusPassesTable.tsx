import React from 'react';
import { format } from 'date-fns';
import { Eye, Edit2, Ban, CheckCircle } from 'lucide-react';
import { BusPass, PassStatus, getPassStatusColor, PASS_STATUS_LABELS } from '../../../types/bus.types';
import { cn } from '../../../lib/cn';
import { EmptyState } from '../../../components/shared/EmptyState';
import { Users } from 'lucide-react';

interface BusPassesTableProps {
  passes: BusPass[];
  isLoading: boolean;
  onViewPass: (pass: BusPass) => void;
  onStatusChange: (id: string, status: PassStatus) => void;
}

export const BusPassesTable: React.FC<BusPassesTableProps> = ({ passes, isLoading, onViewPass, onStatusChange }) => {
  if (isLoading) {
    return <div className="text-center py-8 text-slate-400">Loading passes...</div>;
  }

  if (passes.length === 0) {
    return (
      <div className="bg-[#1E293B] border border-slate-800 rounded-xl py-12">
        <EmptyState 
          icon={<Users className="w-12 h-12 text-slate-600" />}
          title="No Passes Found"
          description="There are currently no active bus passes."
        />
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1E293B] border border-slate-800 rounded-xl overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
            <th className="px-6 py-4 font-medium">Pass Number</th>
            <th className="px-6 py-4 font-medium">Student</th>
            <th className="px-6 py-4 font-medium">Route & Stop</th>
            <th className="px-6 py-4 font-medium">Validity</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {passes.map((pass) => (
            <tr key={pass.id} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
              <td className="px-6 py-4">
                <span className="font-mono text-sm text-slate-300">{pass.passNumber}</span>
              </td>
              <td className="px-6 py-4">
                <div className="font-medium text-slate-200">{pass.studentName}</div>
                <div className="text-xs text-slate-500">{pass.enrollmentNumber}</div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-slate-300">{pass.routeName}</div>
                <div className="text-xs text-slate-500">{pass.pickupStop}</div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-slate-300">
                  {format(new Date(pass.validFrom), 'dd MMM yyyy')} - {format(new Date(pass.validTo), 'dd MMM yyyy')}
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium border", getPassStatusColor(pass.status))}>
                  {PASS_STATUS_LABELS[pass.status]}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button 
                    onClick={() => onViewPass(pass)}
                    className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors"
                    title="View Pass"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  
                  {pass.status === PassStatus.Active ? (
                    <button 
                      onClick={() => onStatusChange(pass.id, PassStatus.Suspended)}
                      className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-amber-500/10 rounded-md transition-colors"
                      title="Suspend Pass"
                    >
                      <Ban className="w-4 h-4" />
                    </button>
                  ) : (
                    <button 
                      onClick={() => onStatusChange(pass.id, PassStatus.Active)}
                      className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-md transition-colors"
                      title="Activate Pass"
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
