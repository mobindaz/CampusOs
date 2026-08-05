import React from 'react';
import { AttendanceRecord, getAttendanceStatusColor, ATTENDANCE_STATUS_LABELS, ATTENDANCE_TYPE_LABELS } from '../../../types/attendance.types';
import { Badge } from '../../../components/shared/Badge';
import { formatDate } from '../../../lib/helpers/dateHelpers';

interface AttendanceTableRowProps {
  record: AttendanceRecord;
}

export const AttendanceTableRow: React.FC<AttendanceTableRowProps> = ({ record }) => {
  return (
    <tr className="hover:bg-slate-800/20 transition-colors group">
      <td className="p-4">
        <div>
          <p className="font-medium text-white">{record.studentName}</p>
          <p className="text-xs text-slate-400">{record.studentRollNo}</p>
        </div>
      </td>
      <td className="p-4 text-slate-300">{formatDate(record.date)}</td>
      <td className="p-4 text-slate-300">
        <Badge className={getAttendanceStatusColor(record.status)}>
          {ATTENDANCE_STATUS_LABELS[record.status]}
        </Badge>
      </td>
      <td className="p-4 text-slate-300">{ATTENDANCE_TYPE_LABELS[record.type]}</td>
      <td className="p-4 text-slate-300">{record.courseName || '-'}</td>
      <td className="p-4 text-slate-400 text-sm">{record.remarks || '-'}</td>
    </tr>
  );
};
