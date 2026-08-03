import React from 'react';
import { UsersX } from 'lucide-react';
import { StudentListItem } from '../../../types/student.types';
import { EmptyState } from '../../../components/shared/EmptyState';
import { StudentTableRow } from './StudentTableRow';

interface StudentTableProps {
  students: StudentListItem[];
  isLoading: boolean;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onStatusChange: (student: StudentListItem) => void;
  selectedIds: string[];
  onSelectAll: (checked: boolean) => void;
  onSelectRow: (id: string, checked: boolean) => void;
}

export function StudentTable({
  students, isLoading, onView, onEdit, onDelete, onStatusChange, selectedIds, onSelectAll, onSelectRow
}: StudentTableProps) {
  
  if (isLoading) {
    return (
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#172033] border-b border-white/10">
              <th className="px-4 py-3 w-10"></th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Student</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Enrollment No</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Program</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Semester</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-[#1E293B]">
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-white/5">
                <td className="px-4 py-4"><div className="w-4 h-4 bg-white/5 rounded animate-pulse" /></td>
                <td className="px-4 py-4"><div className="flex items-center space-x-3"><div className="w-10 h-10 bg-white/5 rounded-full animate-pulse" /><div className="w-24 h-4 bg-white/5 rounded animate-pulse" /></div></td>
                <td className="px-4 py-4"><div className="w-20 h-4 bg-white/5 rounded animate-pulse" /></td>
                <td className="px-4 py-4"><div className="w-32 h-4 bg-white/5 rounded animate-pulse" /></td>
                <td className="px-4 py-4"><div className="w-16 h-6 bg-white/5 rounded-md animate-pulse" /></td>
                <td className="px-4 py-4"><div className="w-20 h-6 bg-white/5 rounded-full animate-pulse" /></td>
                <td className="px-4 py-4 text-right"><div className="w-8 h-8 bg-white/5 rounded-full inline-block animate-pulse" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (students.length === 0) {
    return <EmptyState icon={UsersX} title="No students found" description="Adjust your filters or add a new student." />;
  }

  const allSelected = students.length > 0 && selectedIds.length === students.length;

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#172033] border-b border-white/10">
            <th className="px-4 py-3 w-10">
              <input 
                type="checkbox" 
                checked={allSelected}
                onChange={(e) => onSelectAll(e.target.checked)}
                className="rounded border-white/20 bg-[#0F172A] text-indigo-500 focus:ring-indigo-500"
              />
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Student</th>
            <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Enrollment No</th>
            <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Program</th>
            <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Semester</th>
            <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase">Status</th>
            <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-[#1E293B]">
          {students.map(student => (
            <StudentTableRow 
              key={student.id} 
              student={student}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
              isSelected={selectedIds.includes(student.id)}
              onSelect={onSelectRow}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
