import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const useComplaintsAnalytics = (params?: AnalyticsSearchParams) => {
  return useQuery({
    queryKey: ['complaintsAnalytics', params],
    queryFn: () => reportsApi.getComplaintsAnalytics(params),
    staleTime: 5 * 60 * 1000,
  });
};
