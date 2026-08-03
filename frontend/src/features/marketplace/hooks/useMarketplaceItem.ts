import { useQuery } from '@tanstack/react-query';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';

export const useMarketplaceItem = (id: string) => {
  return useQuery({
    queryKey: ['marketplace-item', id],
    queryFn: () => marketplaceApi.getItemById(id),
    enabled: !!id,
  });
};
