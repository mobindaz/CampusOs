import { useQuery } from '@tanstack/react-query';
import { attendanceApi } from '../../../api/endpoints/attendance.api';
import { AttendanceQueryParams } from '../../../types/attendance.types';

export const useAttendanceShortage = (params: AttendanceQueryParams) => {
  return useQuery({
    queryKey: ['attendance', 'shortage', params],
    queryFn: () => attendanceApi.getShortageList({ ...params, isShortageOnly: true }),
  });
};
