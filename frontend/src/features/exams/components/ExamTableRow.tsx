import React from 'react';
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
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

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
      <td className="py-4 px-4 text-right">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
              <MoreHorizontal className="w-4 h-4 text-slate-400" />
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="min-w-[160px] bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl py-1 z-50"
              sideOffset={5}
              align="end"
            >
              {exam.status !== ExamStatus.ResultsPublished && (
                <DropdownMenu.Item
                  className="flex items-center px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer outline-none"
                  onClick={() => onEnterMarks(exam)}
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Enter Marks
                </DropdownMenu.Item>
              )}

              {exam.status === ExamStatus.Completed && (
                <DropdownMenu.Item
                  className="flex items-center px-3 py-2 text-sm text-indigo-400 hover:bg-indigo-500/20 cursor-pointer outline-none"
                  onClick={() => onPublish(exam)}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Publish Results
                </DropdownMenu.Item>
              )}

              <DropdownMenu.Item
                className="flex items-center px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer outline-none"
                onClick={() => onEdit(exam)}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </DropdownMenu.Item>

              <DropdownMenu.Item
                className="flex items-center px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10 cursor-pointer outline-none"
                onClick={() => onDelete(exam)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </td>
    </tr>
  );
};
