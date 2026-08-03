import { useMutation, useQueryClient } from '@tanstack/react-query';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';
import { UpdateMarketplaceItemRequest } from '../../../types/marketplace.types';

export const useUpdateMarketplaceItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateMarketplaceItemRequest }) => 
      marketplaceApi.updateItem(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['marketplace-item', id] });
      queryClient.invalidateQueries({ queryKey: ['marketplace-items'] });
      queryClient.invalidateQueries({ queryKey: ['my-marketplace-listings'] });
    },
  });
};
