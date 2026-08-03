import React from 'react';
import { ExamListItem } from '../../../types/exam.types';
import { ExamTableRow } from './ExamTableRow';
import { EmptyState } from '../../../components/shared/EmptyState';
import { CalendarX } from 'lucide-react';

interface ExamTableProps {
  exams: ExamListItem[];
  isLoading: boolean;
  onEdit: (exam: ExamListItem) => void;
  onDelete: (exam: ExamListItem) => void;
  onEnterMarks: (exam: ExamListItem) => void;
  onPublish: (exam: ExamListItem) => void;
}

export const ExamTable: React.FC<ExamTableProps> = ({
  exams,
  isLoading,
  onEdit,
  onDelete,
  onEnterMarks,
  onPublish,
}) => {
  if (isLoading) {
    return (
      <div className="bg-[#1E293B] border border-slate-700/50 rounded-xl overflow-hidden">
        <div className="animate-pulse">
          <div className="h-12 bg-slate-800/50 border-b border-slate-700/50"></div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 border-b border-slate-700/50 flex items-center px-4">
              <div className="h-4 bg-slate-700 rounded w-1/4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (exams.length === 0) {
    return (
      <EmptyState
        icon={<CalendarX className="w-12 h-12 text-slate-500" />}
        title="No exams found"
        description="Try adjusting your filters or schedule a new exam."
      />
    );
  }

  return (
    <div className="bg-[#1E293B] border border-slate-700/50 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 border-b border-slate-700/50">
            <tr>
              <th className="py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Exam & Course</th>
              <th className="py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Type</th>
              <th className="py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Date & Time</th>
              <th className="py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Venue</th>
              <th className="py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Max Marks</th>
              <th className="py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
              <th className="py-3 px-4 text-xs font-medium text-slate-400 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {exams.map((exam) => (
              <ExamTableRow
                key={exam.id}
                exam={exam}
                onEdit={onEdit}
                onDelete={onDelete}
                onEnterMarks={onEnterMarks}
                onPublish={onPublish}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
