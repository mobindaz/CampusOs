export enum ItemCategory {
  Books_Notes = 1,
  Electronics_Gadgets = 2,
  Furniture = 3,
  Clothing_Accessories = 4,
  Bicycles_Vehicles = 5,
  Sports_Fitness = 6,
  HostelEssentials = 7,
  Other = 8
}

export enum ItemCondition {
  New = 1,
  LikeNew = 2,
  Good = 3,
  Fair = 4,
  Poor = 5
}

export enum ListingStatus {
  Active = 1,
  Reserved = 2,
  Sold = 3,
  Expired = 4,
  Removed = 5
}

export interface MarketplaceItemListItem {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: ItemCategory;
  condition: ItemCondition;
  status: ListingStatus;
  thumbnailUrl?: string;
  sellerId: string;
  sellerName: string;
  location: string;
  createdAt: string;
  views: number;
}

export interface MarketplaceItemDetail extends MarketplaceItemListItem {
  description: string;
  imageUrls: string[];
  negotiable: boolean;
  sellerContact?: string;
  sellerAvatar?: string;
  updatedAt: string;
  inquiryCount: number;
}

export interface MarketplaceInquiry {
  id: string;
  itemId: string;
  buyerId: string;
  buyerName: string;
  buyerContact: string;
  message: string;
  offerPrice?: number;
  createdAt: string;
}

export interface CreateMarketplaceItemRequest {
  title: string;
  description: string;
  price: number;
  category: ItemCategory;
  condition: ItemCondition;
  location: string;
  negotiable: boolean;
  imageUrls?: string[];
}

export interface UpdateMarketplaceItemRequest extends Partial<CreateMarketplaceItemRequest> {}

export interface SendInquiryRequest {
  message: string;
  offerPrice?: number;
  contactNumber: string;
}

export interface MarketplaceStats {
  activeListingsCount: number;
  totalItemsSold: number;
  booksNotesCount: number;
  electronicsCount: number;
}

export interface MarketplaceItemsQueryParams {
  searchTerm?: string;
  category?: ItemCategory;
  condition?: ItemCondition;
  status?: ListingStatus;
  minPrice?: number;
  maxPrice?: number;
  sellerId?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export const ITEM_CATEGORY_LABELS: Record<number, string> = {
  [ItemCategory.Books_Notes]: 'Books & Notes',
  [ItemCategory.Electronics_Gadgets]: 'Electronics',
  [ItemCategory.Furniture]: 'Furniture',
  [ItemCategory.Clothing_Accessories]: 'Clothing',
  [ItemCategory.Bicycles_Vehicles]: 'Vehicles',
  [ItemCategory.Sports_Fitness]: 'Sports',
  [ItemCategory.HostelEssentials]: 'Hostel Essentials',
  [ItemCategory.Other]: 'Other'
};

export const ITEM_CONDITION_LABELS: Record<number, string> = {
  [ItemCondition.New]: 'New',
  [ItemCondition.LikeNew]: 'Like New',
  [ItemCondition.Good]: 'Good',
  [ItemCondition.Fair]: 'Fair',
  [ItemCondition.Poor]: 'Poor'
};

export const LISTING_STATUS_LABELS: Record<number, string> = {
  [ListingStatus.Active]: 'Active',
  [ListingStatus.Reserved]: 'Reserved',
  [ListingStatus.Sold]: 'Sold',
  [ListingStatus.Expired]: 'Expired',
  [ListingStatus.Removed]: 'Removed'
};

export function getListingStatusColor(status: ListingStatus): string {
  switch (status) {
    case ListingStatus.Active: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case ListingStatus.Reserved: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case ListingStatus.Sold: return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case ListingStatus.Expired: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    case ListingStatus.Removed: return 'bg-red-500/10 text-red-500 border-red-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}

export function getItemConditionColor(condition: ItemCondition): string {
  switch (condition) {
    case ItemCondition.New: return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
    case ItemCondition.LikeNew: return 'bg-teal-500/10 text-teal-500 border-teal-500/20';
    case ItemCondition.Good: return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case ItemCondition.Fair: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case ItemCondition.Poor: return 'bg-red-500/10 text-red-500 border-red-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}
