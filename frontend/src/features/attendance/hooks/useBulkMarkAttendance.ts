import { useMutation, useQueryClient } from '@tanstack/react-query';
import { attendanceApi } from '../../../api/endpoints/attendance.api';
import { BulkMarkAttendanceRequest } from '../../../types/attendance.types';

export const useBulkMarkAttendance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BulkMarkAttendanceRequest) => attendanceApi.bulkMark(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] });
    },
  });
};
