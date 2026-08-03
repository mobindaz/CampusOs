import { axiosInstance } from '../../api/axiosInstance';
import {
  MarketplaceItemListItem,
  MarketplaceItemDetail,
  MarketplaceInquiry,
  CreateMarketplaceItemRequest,
  UpdateMarketplaceItemRequest,
  SendInquiryRequest,
  MarketplaceStats,
  MarketplaceItemsQueryParams,
  ListingStatus
} from '../../types/marketplace.types';

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export const marketplaceApi = {
  getItems: async (params: MarketplaceItemsQueryParams): Promise<PaginatedList<MarketplaceItemListItem>> => {
    const response = await axiosInstance.get('/api/marketplace/items', { params });
    return response.data;
  },

  getItemById: async (id: string): Promise<MarketplaceItemDetail> => {
    const response = await axiosInstance.get(`/api/marketplace/items/${id}`);
    return response.data;
  },

  createItem: async (data: CreateMarketplaceItemRequest): Promise<MarketplaceItemDetail> => {
    const response = await axiosInstance.post('/api/marketplace/items', data);
    return response.data;
  },

  updateItem: async (id: string, data: UpdateMarketplaceItemRequest): Promise<MarketplaceItemDetail> => {
    const response = await axiosInstance.put(`/api/marketplace/items/${id}`, data);
    return response.data;
  },

  updateItemStatus: async (id: string, status: ListingStatus): Promise<MarketplaceItemDetail> => {
    const response = await axiosInstance.patch(`/api/marketplace/items/${id}/status`, { status });
    return response.data;
  },

  deleteItem: async (id: string): Promise<null> => {
    const response = await axiosInstance.delete(`/api/marketplace/items/${id}`);
    return response.data;
  },

  sendInquiry: async (itemId: string, data: SendInquiryRequest): Promise<MarketplaceInquiry> => {
    const response = await axiosInstance.post(`/api/marketplace/items/${itemId}/inquiries`, data);
    return response.data;
  },

  getMyListings: async (): Promise<MarketplaceItemListItem[]> => {
    const response = await axiosInstance.get('/api/marketplace/my-listings');
    return response.data;
  },

  getItemInquiries: async (itemId: string): Promise<MarketplaceInquiry[]> => {
    const response = await axiosInstance.get(`/api/marketplace/items/${itemId}/inquiries`);
    return response.data;
  },

  getStats: async (): Promise<MarketplaceStats> => {
    const response = await axiosInstance.get('/api/marketplace/stats');
    return response.data;
  },

  exportMarketplace: async (params: MarketplaceItemsQueryParams, format: 'excel' | 'pdf'): Promise<Blob> => {
    const response = await axiosInstance.get('/api/marketplace/export', {
      params: { ...params, format },
      responseType: 'blob'
    });
    return response.data;
  }
};
