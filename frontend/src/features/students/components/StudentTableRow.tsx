import React, { useState } from 'react';
import { MoreVertical, Eye, Edit, Trash2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { StudentListItem, STATUS_LABELS, getStatusColor } from '../../../types/student.types';
import { AvatarInitials } from './AvatarInitials';
import { Badge } from '../../../components/shared/Badge';

interface StudentTableRowProps {
  student: StudentListItem;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onStatusChange: (student: StudentListItem) => void;
  isSelected: boolean;
  onSelect: (id: string, checked: boolean) => void;
}

export function StudentTableRow({
  student, onView, onEdit, onDelete, onStatusChange, isSelected, onSelect
}: StudentTableRowProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.tr 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`border-b border-white/5 transition-colors ${isSelected ? 'bg-indigo-500/5' : 'hover:bg-white/5'}`}
    >
      <td className="px-4 py-3">
        <input 
          type="checkbox" 
          checked={isSelected}
          onChange={(e) => onSelect(student.id, e.target.checked)}
          className="rounded border-white/20 bg-[#0F172A] text-indigo-500 focus:ring-indigo-500"
        />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center">
          <AvatarInitials name={`${student.firstName} ${student.lastName}`} photoUrl={student.avatarUrl} size="sm" />
          <div className="ml-3">
            <p className="text-sm font-medium text-white">{student.firstName} {student.lastName}</p>
            <p className="text-xs text-gray-500">{student.email}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-gray-300">{student.enrollmentNumber}</td>
      <td className="px-4 py-3 text-sm text-gray-300">
        <p>{student.programName}</p>
        <p className="text-xs text-gray-500">{student.departmentName}</p>
      </td>
      <td className="px-4 py-3">
        <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-medium bg-[#0F172A] border border-white/10 rounded-md text-gray-300">
          Sem {student.semester}
        </span>
      </td>
      <td className="px-4 py-3">
        <Badge variant="custom" className={getStatusColor(student.status)}>
          {STATUS_LABELS[student.status]}
        </Badge>
      </td>
      <td className="px-4 py-3 relative text-right">
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-1 text-gray-400 hover:text-white rounded-full hover:bg-white/10"
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute right-8 top-8 w-40 bg-[#1E293B] border border-white/10 rounded-xl shadow-xl z-20 overflow-hidden py-1"
              >
                <button onClick={() => { setMenuOpen(false); onView(student.id); }} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white flex items-center">
                  <Eye className="w-4 h-4 mr-2" /> View Profile
                </button>
                <button onClick={() => { setMenuOpen(false); onEdit(student.id); }} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white flex items-center">
                  <Edit className="w-4 h-4 mr-2" /> Edit Details
                </button>
                <button onClick={() => { setMenuOpen(false); onStatusChange(student); }} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white flex items-center">
                  <ShieldAlert className="w-4 h-4 mr-2" /> Change Status
                </button>
                <button onClick={() => { setMenuOpen(false); onDelete(student.id); }} className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5 hover:text-red-300 flex items-center">
                  <Trash2 className="w-4 h-4 mr-2" /> Delete
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </td>
    </motion.tr>
  );
}
