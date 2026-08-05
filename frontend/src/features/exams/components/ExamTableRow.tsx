import React, { useState } from 'react';
import { MoreHorizontal, Edit, Trash2, Edit3, Send } from 'lucide-react';
import { Badge } from '../../../components/shared/Badge';
import {
  ExamListItem,
  EXAM_TYPE_LABELS,
  EXAM_STATUS_LABELS,
  getExamStatusColor,
  ExamStatus,
} from '../../../types/exam.types';
import { formatDate, formatTime } from '../../../lib/helpers/dateHelpers';

interface ExamTableRowProps {
  exam: ExamListItem;
  onEdit: (exam: ExamListItem) => void;
  onDelete: (exam: ExamListItem) => void;
  onEnterMarks: (exam: ExamListItem) => void;
  onPublish: (exam: ExamListItem) => void;
}

export const ExamTableRow: React.FC<ExamTableRowProps> = ({
  exam,
  onEdit,
  onDelete,
  onEnterMarks,
  onPublish,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <tr className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
      <td className="py-4 px-4">
        <div>
          <p className="text-sm font-medium text-slate-200">{exam.title}</p>
          <p className="text-xs text-slate-400 mt-1">
            {exam.courseCode} - {exam.courseName}
          </p>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="text-xs px-2 py-1 bg-slate-700 text-slate-300 rounded-md">
          {EXAM_TYPE_LABELS[exam.type]}
        </span>
      </td>
      <td className="py-4 px-4 text-sm text-slate-300">
        <div>{formatDate(exam.date)}</div>
        <div className="text-xs text-slate-400">
          {formatTime(exam.startTime)} - {formatTime(exam.endTime)}
        </div>
      </td>
      <td className="py-4 px-4 text-sm text-slate-300">{exam.venue}</td>
      <td className="py-4 px-4 text-sm text-slate-300">{exam.totalMarks}</td>
      <td className="py-4 px-4">
        <Badge className={getExamStatusColor(exam.status)}>
          {EXAM_STATUS_LABELS[exam.status]}
        </Badge>
      </td>
      <td className="py-4 px-4 text-right relative">
        <button 
          onClick={() => setOpen(!open)}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <MoreHorizontal className="w-4 h-4 text-slate-400" />
        </button>

        {open && (
          <div 
            onClick={() => setOpen(false)}
            className="absolute right-4 top-12 min-w-[160px] bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl py-1 z-50 text-left"
          >
            {exam.status !== ExamStatus.ResultsPublished && (
              <button
                className="w-full flex items-center px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white"
                onClick={() => onEnterMarks(exam)}
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Enter Marks
              </button>
            )}

            {exam.status === ExamStatus.Completed && (
              <button
                className="w-full flex items-center px-3 py-2 text-sm text-indigo-400 hover:bg-indigo-500/20"
                onClick={() => onPublish(exam)}
              >
                <Send className="w-4 h-4 mr-2" />
                Publish Results
              </button>
            )}

            <button
              className="w-full flex items-center px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white"
              onClick={() => onEdit(exam)}
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </button>

            <button
              className="w-full flex items-center px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10"
              onClick={() => onDelete(exam)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};
