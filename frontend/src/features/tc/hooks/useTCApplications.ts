import { useQuery } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useTCApplications = (params?: any) => {
  return useQuery({
    queryKey: ['tcApplications', params],
    queryFn: () => tcApi.getApplications(params),
  });
};
