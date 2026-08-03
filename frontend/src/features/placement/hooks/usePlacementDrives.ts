import { useQuery } from '@tanstack/react-query';
import { getDrives } from '../../../api/endpoints/placement.api';
import { PlacementDrivesQueryParams } from '../../../types/placement.types';

export const usePlacementDrives = (params: PlacementDrivesQueryParams) => {
  return useQuery({
    queryKey: ['placement-drives', params],
    queryFn: () => getDrives(params)
  });
};
