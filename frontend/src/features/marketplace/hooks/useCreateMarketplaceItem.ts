import { useMutation, useQueryClient } from '@tanstack/react-query';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';

export const useCreateMarketplaceItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: marketplaceApi.createItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['marketplace-items'] });
      queryClient.invalidateQueries({ queryKey: ['my-marketplace-listings'] });
      queryClient.invalidateQueries({ queryKey: ['marketplace-stats'] });
    },
  });
};
