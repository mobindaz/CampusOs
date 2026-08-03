import React from 'react';
import { CourseProgram, getDegreeLevelColor, DEGREE_LEVEL_LABELS } from '../../../types/department.types';
import { Edit, Trash2 } from 'lucide-react';

interface ProgramsTableProps {
  programs: CourseProgram[];
  isLoading: boolean;
  onEdit: (program: CourseProgram) => void;
  onDelete?: (id: string) => void;
}

export const ProgramsTable: React.FC<ProgramsTableProps> = ({
  programs,
  isLoading,
  onEdit,
  onDelete,
}) => {
  if (isLoading) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden p-6 animate-pulse">
        <div className="h-6 bg-slate-800 w-1/4 mb-4 rounded" />
        <div className="space-y-3">
          <div className="h-12 bg-slate-800 rounded-lg" />
          <div className="h-12 bg-slate-800 rounded-lg" />
          <div className="h-12 bg-slate-800 rounded-lg" />
        </div>
      </div>
    );
  }

  if (programs.length === 0) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 p-8 text-center text-slate-400">
        No academic programs found.
      </div>
    );
  }

  return (
    <div className="bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-800">
          <thead className="bg-slate-900/50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Program Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Level</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Duration</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {programs.map((program) => (
              <tr key={program.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-mono text-sm font-semibold text-cyan-400">{program.code}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-white">{program.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-300">{program.departmentName || '—'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDegreeLevelColor(program.degreeLevel)}`}>
                    {DEGREE_LEVEL_LABELS[program.degreeLevel]}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
                  {program.durationYears} Years ({program.totalSemesters} Sem)
                  <br />
                  <span className="text-xs">{program.totalCredits} Credits</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(program)}
                      className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-md transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    {onDelete && (
                      <button
                        onClick={() => onDelete(program.id)}
                        className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
