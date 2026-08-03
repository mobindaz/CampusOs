import { useQuery } from '@tanstack/react-query';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';
import { MarketplaceItemsQueryParams } from '../../../types/marketplace.types';

export const useMarketplaceItems = (params: MarketplaceItemsQueryParams) => {
  return useQuery({
    queryKey: ['marketplace-items', params],
    queryFn: () => marketplaceApi.getItems(params),
    placeholderData: (previousData) => previousData,
  });
};
