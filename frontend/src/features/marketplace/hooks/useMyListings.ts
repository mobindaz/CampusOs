import { useQuery } from '@tanstack/react-query';
import { marketplaceApi } from '../../../api/endpoints/marketplace.api';

export const useMyListings = () => {
  return useQuery({
    queryKey: ['my-marketplace-listings'],
    queryFn: marketplaceApi.getMyListings,
  });
};

export const useItemInquiries = (itemId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['item-inquiries', itemId],
    queryFn: () => marketplaceApi.getItemInquiries(itemId),
    enabled: enabled && !!itemId,
  });
}
