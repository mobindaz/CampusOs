import { useQuery } from '@tanstack/react-query';
import { attendanceApi } from '../../../api/endpoints/attendance.api';
import { AttendanceQueryParams } from '../../../types/attendance.types';

export const useAttendanceRecords = (params: AttendanceQueryParams) => {
  return useQuery({
    queryKey: ['attendance', params],
    queryFn: () => attendanceApi.getRecords(params),
    placeholderData: (previousData) => previousData,
  });
};
