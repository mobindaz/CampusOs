import { useQuery } from '@tanstack/react-query';
import { getApplications } from '../../../api/endpoints/placement.api';
import { PlacementApplicationsQueryParams } from '../../../types/placement.types';

export const usePlacementApplications = (params: PlacementApplicationsQueryParams) => {
  return useQuery({
    queryKey: ['placement-applications', params],
    queryFn: () => getApplications(params)
  });
};
