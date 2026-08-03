import { useMutation, useQueryClient } from '@tanstack/react-query';
import { attendanceApi } from '../../../api/endpoints/attendance.api';
import { AttendanceStatus } from '../../../types/attendance.types';

export const useUpdateAttendance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status, remarks }: { id: string; status: AttendanceStatus; remarks?: string }) => 
      attendanceApi.updateRecord(id, status, remarks),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    },
  });
};
