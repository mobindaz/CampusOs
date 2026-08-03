import { useMutation } from '@tanstack/react-query';
import { attendanceApi } from '../../../api/endpoints/attendance.api';
import { AttendanceQueryParams } from '../../../types/attendance.types';

export const useExportAttendance = () => {
  return useMutation({
    mutationFn: (params: AttendanceQueryParams) => attendanceApi.exportAttendance(params),
    onSuccess: (data, variables) => {
      const blob = new Blob([data], { type: 'application/octet-stream' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      // Depending on params, append appropriate extension, defaulting to excel for this mock
      const ext = 'xlsx';
      link.setAttribute('download', `attendance_export_${new Date().getTime()}.${ext}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    },
  });
};
