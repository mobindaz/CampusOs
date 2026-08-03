import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const useRevenueAnalytics = (params?: AnalyticsSearchParams) => {
  return useQuery({
    queryKey: ['revenueAnalytics', params],
    queryFn: () => reportsApi.getRevenueAnalytics(params),
    staleTime: 5 * 60 * 1000,
  });
};
