import { useQuery } from '@tanstack/react-query';
import { hostelApi } from '../../../api/endpoints/hostel.api';

export const useHostelBlocks = () => {
  return useQuery({
    queryKey: ['hostel-blocks'],
    queryFn: hostelApi.getBlocks,
  });
};
