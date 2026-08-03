import { useQuery } from '@tanstack/react-query';
import { getCompanies } from '../../../api/endpoints/placement.api';

export const useCompanies = () => {
  return useQuery({
    queryKey: ['placement-companies'],
    queryFn: getCompanies
  });
};
