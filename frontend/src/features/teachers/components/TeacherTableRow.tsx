import React, { useState } from 'react';
import { MoreVertical, Edit2, Trash2, Eye, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
  TeacherListItem, 
  DESIGNATION_LABELS, 
  TEACHER_STATUS_LABELS, 
  QUALIFICATION_LABELS,
  getTeacherStatusColor 
} from '../../../types/teacher.types';
import { Badge } from '../../../components/shared/Badge';

interface TeacherTableRowProps {
  teacher: TeacherListItem;
  onDelete: (id: string) => void;
  onChangeStatus: (teacher: TeacherListItem) => void;
}

export const TeacherTableRow: React.FC<TeacherTableRowProps> = ({ teacher, onDelete, onChangeStatus }) => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const getInitials = (first: string, last: string) => `${first[0]}${last[0]}`.toUpperCase();

  return (
    <tr className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors group">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg">
            {teacher.avatarUrl ? (
              <img src={teacher.avatarUrl} alt="Avatar" className="h-full w-full rounded-full object-cover" />
            ) : (
              getInitials(teacher.firstName, teacher.lastName)
            )}
          </div>
          <div>
            <div className="font-medium text-white group-hover:text-indigo-400 transition-colors cursor-pointer" onClick={() => navigate(`/teachers/${teacher.id}`)}>
              {teacher.firstName} {teacher.lastName}
            </div>
            <div className="text-xs text-slate-400">{teacher.email}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
        {teacher.employeeCode}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-white">{DESIGNATION_LABELS[teacher.designation]}</div>
        <div className="text-xs text-slate-400">{QUALIFICATION_LABELS[teacher.qualification]}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
        {teacher.departmentName}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getTeacherStatusColor(teacher.status)}`}>
          {TEACHER_STATUS_LABELS[teacher.status]}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
        <button 
          onClick={() => setShowMenu(!showMenu)}
          className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-700 transition-colors"
        >
          <MoreVertical size={18} />
        </button>
        
        {showMenu && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
            <div className="absolute right-8 top-10 w-48 bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl z-20 py-1 overflow-hidden">
              <button 
                onClick={() => { setShowMenu(false); navigate(`/teachers/${teacher.id}`); }}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Eye size={16} /> View Profile
              </button>
              <button 
                onClick={() => { setShowMenu(false); navigate(`/teachers/${teacher.id}/edit`); }}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Edit2 size={16} /> Edit Details
              </button>
              <button 
                onClick={() => { setShowMenu(false); onChangeStatus(teacher); }}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-amber-400 hover:bg-slate-700 transition-colors"
              >
                <ShieldAlert size={16} /> Change Status
              </button>
              <div className="h-px bg-slate-700 my-1" />
              <button 
                onClick={() => { setShowMenu(false); onDelete(teacher.id); }}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-400 hover:bg-slate-700 transition-colors"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </>
        )}
      </td>
    </tr>
  );
};
