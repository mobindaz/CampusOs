import { useQuery } from '@tanstack/react-query';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';

export const useMarketplaceStats = () => {
  return useQuery({
    queryKey: ['marketplace-stats'],
    queryFn: marketplaceApi.getStats,
    staleTime: 5 * 60 * 1000,
  });
};
