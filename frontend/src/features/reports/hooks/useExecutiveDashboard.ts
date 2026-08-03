import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const useExecutiveDashboard = (params?: AnalyticsSearchParams) => {
  return useQuery({
    queryKey: ['executiveDashboard', params],
    queryFn: () => reportsApi.getExecutiveDashboard(params),
    staleTime: 5 * 60 * 1000,
  });
};
