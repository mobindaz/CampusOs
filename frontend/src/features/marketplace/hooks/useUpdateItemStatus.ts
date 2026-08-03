import { useMutation, useQueryClient } from '@tanstack/react-query';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';
import { ListingStatus } from '../../../types/marketplace.types';

export const useUpdateItemStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ListingStatus }) => 
      marketplaceApi.updateItemStatus(id, status),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['marketplace-item', id] });
      queryClient.invalidateQueries({ queryKey: ['marketplace-items'] });
      queryClient.invalidateQueries({ queryKey: ['my-marketplace-listings'] });
    },
  });
};
