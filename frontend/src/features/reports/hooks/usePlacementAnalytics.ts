import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const usePlacementAnalytics = (params?: AnalyticsSearchParams) => {
  return useQuery({
    queryKey: ['placementAnalytics', params],
    queryFn: () => reportsApi.getPlacementAnalytics(params),
    staleTime: 5 * 60 * 1000,
  });
};
