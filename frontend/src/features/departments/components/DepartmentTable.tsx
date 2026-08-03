import React from 'react';
import { DepartmentTableRow } from './DepartmentTableRow';
import { Department } from '../../../types/department.types';

interface DepartmentTableProps {
  departments: Department[];
  isLoading: boolean;
  onEdit: (department: Department) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const DepartmentTable: React.FC<DepartmentTableProps> = ({
  departments,
  isLoading,
  onEdit,
  onDelete,
  onView,
}) => {
  if (isLoading) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden">
        <div className="animate-pulse flex flex-col">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex p-4 gap-4 border-b border-slate-800">
              <div className="w-12 h-12 bg-slate-800 rounded-lg" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-slate-800 rounded w-3/4" />
                <div className="h-3 bg-slate-800 rounded w-1/2" />
              </div>
              <div className="w-24 h-8 bg-slate-800 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (departments.length === 0) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 p-8 text-center text-slate-400">
        No departments found.
      </div>
    );
  }

  return (
    <div className="bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-800">
          <thead className="bg-slate-900/50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Department
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Head of Department
              </th>
              <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-slate-400 uppercase tracking-wider">
                Programs
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                People
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {departments.map((department) => (
              <DepartmentTableRow
                key={department.id}
                department={department}
                onEdit={onEdit}
                onDelete={onDelete}
                onView={onView}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
