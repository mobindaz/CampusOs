import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const useLibraryAnalytics = (params?: AnalyticsSearchParams) => {
  return useQuery({
    queryKey: ['libraryAnalytics', params],
    queryFn: () => reportsApi.getLibraryAnalytics(params),
    staleTime: 5 * 60 * 1000,
  });
};
