import { useQuery } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useTCStats = () => {
  return useQuery({
    queryKey: ['tcStats'],
    queryFn: () => tcApi.getStats(),
  });
};
