import { useQuery } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useTCApplication = (id: string) => {
  return useQuery({
    queryKey: ['tcApplication', id],
    queryFn: () => tcApi.getById(id),
    enabled: !!id,
  });
};
