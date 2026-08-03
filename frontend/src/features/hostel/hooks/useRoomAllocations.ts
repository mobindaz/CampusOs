import { useQuery } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';
import { AllocationsQueryParams } from '../../../types/hostel.types';

export const useRoomAllocations = (params: AllocationsQueryParams) => {
  return useQuery({
    queryKey: ['hostel-allocations', params],
    queryFn: () => hostelApi.getAllocations(params),
  });
};
