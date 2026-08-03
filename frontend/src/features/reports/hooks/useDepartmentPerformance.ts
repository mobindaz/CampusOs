import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const useDepartmentPerformance = (params?: AnalyticsSearchParams) => {
  return useQuery({
    queryKey: ['departmentPerformance', params],
    queryFn: () => reportsApi.getDepartmentPerformance(params),
    staleTime: 5 * 60 * 1000,
  });
};
