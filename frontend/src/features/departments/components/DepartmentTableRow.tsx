import React from 'react';
import { MoreHorizontal, Edit, Trash2, Eye } from 'lucide-react';
import { Department, getDepartmentStatusColor, DEPARTMENT_STATUS_LABELS } from '../../../types/department.types';

interface DepartmentTableRowProps {
  department: Department;
  onEdit: (department: Department) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
}

export const DepartmentTableRow: React.FC<DepartmentTableRowProps> = ({
  department,
  onEdit,
  onDelete,
  onView,
}) => {
  return (
    <tr className="hover:bg-slate-800/50 transition-colors border-b border-slate-800 last:border-b-0">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10 bg-indigo-500/10 text-indigo-400 rounded-lg flex items-center justify-center font-bold text-sm">
            {department.code}
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-white">{department.name}</div>
            <div className="text-sm text-slate-400">{department.building}, Rm {department.roomNumber}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-slate-300">{department.hodName}</div>
        <div className="text-xs text-slate-500">{department.hodEmail}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-center">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
          {department.totalPrograms} Programs
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-slate-400">Faculty: {department.totalFaculty}</span>
          <span className="text-xs text-slate-400">Students: {department.totalStudents}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDepartmentStatusColor(department.status)}`}>
          {DEPARTMENT_STATUS_LABELS[department.status]}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => onView(department.id)}
            className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit(department)}
            className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-md transition-colors"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(department.id)}
            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
};
