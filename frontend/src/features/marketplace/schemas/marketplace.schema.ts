import { z } from 'zod';
import { ItemCategory, ItemCondition } from '../../../types/marketplace.types';

export const createMarketplaceItemSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title cannot exceed 100 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(2000, 'Description cannot exceed 2000 characters'),
  price: z.number().min(0, 'Price cannot be negative'),
  category: z.nativeEnum(ItemCategory, { required_error: 'Please select a category' }),
  condition: z.nativeEnum(ItemCondition, { required_error: 'Please select a condition' }),
  location: z.string().min(2, 'Location must be at least 2 characters'),
  negotiable: z.boolean().default(false),
  imageUrls: z.array(z.string().url('Invalid URL')).max(5, 'Maximum 5 images allowed').optional(),
});

export type CreateMarketplaceItemSchema = z.infer<typeof createMarketplaceItemSchema>;

export const sendInquirySchema = z.object({
  message: z.string().min(5, 'Message must be at least 5 characters').max(500, 'Message cannot exceed 500 characters'),
  offerPrice: z.number().min(0, 'Offer price cannot be negative').optional(),
  contactNumber: z.string().min(10, 'Valid contact number required').max(15, 'Contact number too long'),
});

export type SendInquirySchema = z.infer<typeof sendInquirySchema>;
