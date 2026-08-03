import { useMutation, useQueryClient } from '@tanstack/react-query';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';
import { SendInquiryRequest } from '../../../types/marketplace.types';

export const useSendInquiry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ itemId, data }: { itemId: string; data: SendInquiryRequest }) => 
      marketplaceApi.sendInquiry(itemId, data),
    onSuccess: (_, { itemId }) => {
      queryClient.invalidateQueries({ queryKey: ['marketplace-item', itemId] });
    },
  });
};
