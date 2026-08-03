import React, { useState } from 'react';
import { TeacherListItem } from '../../../types/teacher.types';
import { TeacherTableRow } from './TeacherTableRow';
import { EmptyState } from '../../../components/shared/EmptyState';
import { Users } from 'lucide-react';

interface TeacherTableProps {
  teachers: TeacherListItem[];
  isLoading: boolean;
  onDelete: (id: string) => void;
  onChangeStatus: (teacher: TeacherListItem) => void;
}

export const TeacherTable: React.FC<TeacherTableProps> = ({ teachers, isLoading, onDelete, onChangeStatus }) => {
  if (isLoading) {
    return (
      <div className="w-full bg-[#1E293B] rounded-xl border border-slate-700 overflow-hidden">
        <div className="animate-pulse">
          <div className="h-12 bg-slate-800/50 border-b border-slate-700" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-20 border-b border-slate-700/50 flex items-center px-6 gap-6">
              <div className="h-10 w-10 rounded-full bg-slate-700" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-slate-700 rounded w-1/4" />
                <div className="h-3 bg-slate-700 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (teachers.length === 0) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-700 p-12 flex flex-col items-center justify-center text-center">
        <div className="h-16 w-16 bg-slate-800 rounded-full flex items-center justify-center text-slate-500 mb-4">
          <Users size={32} />
        </div>
        <h3 className="text-lg font-medium text-white mb-1">No teachers found</h3>
        <p className="text-slate-400 max-w-sm">We couldn't find any teachers matching your criteria. Try adjusting your filters or search term.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#1E293B] rounded-xl border border-slate-700 overflow-x-auto shadow-xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-800/50 text-slate-300 text-sm font-semibold uppercase tracking-wider border-b border-slate-700">
            <th className="px-6 py-4">Faculty</th>
            <th className="px-6 py-4">Emp Code</th>
            <th className="px-6 py-4">Designation</th>
            <th className="px-6 py-4">Department</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/50">
          {teachers.map((teacher) => (
            <TeacherTableRow 
              key={teacher.id} 
              teacher={teacher} 
              onDelete={onDelete}
              onChangeStatus={onChangeStatus}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};
