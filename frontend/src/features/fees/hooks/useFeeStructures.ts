import { useQuery } from '@tanstack/react-query';
import { getStructures } from '../../../api/endpoints/fees.api';

export const useFeeStructures = () => {
  return useQuery({
    queryKey: ['fee-structures'],
    queryFn: getStructures,
  });
};
