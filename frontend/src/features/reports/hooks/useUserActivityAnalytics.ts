import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const useUserActivityAnalytics = (params?: AnalyticsSearchParams) => {
  return useQuery({
    queryKey: ['userActivityAnalytics', params],
    queryFn: () => reportsApi.getUserActivityAnalytics(params),
    staleTime: 5 * 60 * 1000,
  });
};
