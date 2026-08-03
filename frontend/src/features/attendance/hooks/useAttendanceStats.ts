import { useQuery } from '@tanstack/react-query';
import { attendanceApi } from '../../../api/endpoints/attendance.api';
import { AttendanceQueryParams } from '../../../types/attendance.types';

export const useAttendanceStats = (params: AttendanceQueryParams) => {
  return useQuery({
    queryKey: ['attendance', 'stats', params],
    queryFn: () => attendanceApi.getStats(params),
  });
};
