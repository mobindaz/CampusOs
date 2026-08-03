import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const useAttendanceHeatmap = (params?: AnalyticsSearchParams) => {
  return useQuery({
    queryKey: ['attendanceHeatmap', params],
    queryFn: () => reportsApi.getAttendanceHeatmap(params),
    staleTime: 5 * 60 * 1000,
  });
};
