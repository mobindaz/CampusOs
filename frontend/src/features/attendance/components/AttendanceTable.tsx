import React from 'react';
import { AttendanceRecord } from '../../../types/attendance.types';
import { AttendanceTableRow } from './AttendanceTableRow';
import { EmptyState } from '../../../components/shared/EmptyState';
import { Calendar } from 'lucide-react';

interface AttendanceTableProps {
  records: AttendanceRecord[];
  isLoading: boolean;
}

export const AttendanceTable: React.FC<AttendanceTableProps> = ({ records, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#0F172A]">
            <tr>
              {['Student', 'Date', 'Status', 'Type', 'Course', 'Remarks'].map(h => (
                <th key={h} className="p-4 text-sm font-medium text-slate-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="border-t border-slate-800/50">
                <td colSpan={6} className="p-4">
                  <div className="h-6 bg-slate-800 rounded animate-pulse w-full"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (!records?.length) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 p-8">
        <EmptyState 
          icon={Calendar} 
          title="No attendance records found" 
          description="Try adjusting your filters or date range." 
        />
      </div>
    );
  }

  return (
    <div className="bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left whitespace-nowrap">
          <thead className="bg-[#0F172A]">
            <tr>
              <th className="p-4 text-sm font-medium text-slate-400">Student</th>
              <th className="p-4 text-sm font-medium text-slate-400">Date</th>
              <th className="p-4 text-sm font-medium text-slate-400">Status</th>
              <th className="p-4 text-sm font-medium text-slate-400">Type</th>
              <th className="p-4 text-sm font-medium text-slate-400">Course</th>
              <th className="p-4 text-sm font-medium text-slate-400">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {records.map((record) => (
              <AttendanceTableRow key={record.id} record={record} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
