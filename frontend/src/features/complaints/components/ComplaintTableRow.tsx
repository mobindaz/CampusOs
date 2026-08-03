import React from 'react';
import { 
  ComplaintListItem, 
  COMPLAINT_CATEGORY_LABELS, 
  COMPLAINT_PRIORITY_LABELS, 
  COMPLAINT_STATUS_LABELS, 
  getComplaintPriorityColor, 
  getComplaintStatusColor 
} from '../../../types/complaint.types';
import { Link } from 'react-router-dom';
import { Eye, Clock } from 'lucide-react';
import { cn } from '../../../lib/cn';

interface ComplaintTableRowProps {
  complaint: ComplaintListItem;
}

export const ComplaintTableRow: React.FC<ComplaintTableRowProps> = ({ complaint }) => {
  return (
    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors group">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div>
            <div className="text-sm font-medium text-white">{complaint.ticketNumber}</div>
            <div className="text-xs text-slate-400 mt-1 flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {new Date(complaint.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-white line-clamp-1">{complaint.title}</div>
        <div className="text-xs text-slate-400 mt-1">
          {complaint.isAnonymous ? 'Anonymous' : complaint.complainantName}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="px-2.5 py-1 text-xs font-medium bg-[#0F172A] text-slate-300 rounded-md border border-white/10">
          {COMPLAINT_CATEGORY_LABELS[complaint.category]}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={cn('px-2.5 py-1 text-xs font-medium rounded-md border', getComplaintPriorityColor(complaint.priority))}>
          {COMPLAINT_PRIORITY_LABELS[complaint.priority]}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={cn('px-2.5 py-1 text-xs font-medium rounded-full border', getComplaintStatusColor(complaint.status))}>
          {COMPLAINT_STATUS_LABELS[complaint.status]}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
        {complaint.assignedToName || 'Unassigned'}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <Link 
          to={`/complaints/${complaint.id}`}
          className="text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 p-2 rounded-lg inline-flex transition-colors"
        >
          <Eye className="w-4 h-4" />
        </Link>
      </td>
    </tr>
  );
};
