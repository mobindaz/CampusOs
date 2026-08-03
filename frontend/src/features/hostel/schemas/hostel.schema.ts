import { z } from 'zod';
import { HostelType, RoomType } from '../../../types/hostel.types';

export const createHostelBlockSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  code: z.string().min(1, 'Code is required').max(20),
  type: z.nativeEnum(HostelType, { errorMap: () => ({ message: 'Invalid Hostel Type' }) }),
  wardenName: z.string().min(1, 'Warden name is required').max(100),
  wardenPhone: z.string().min(1, 'Phone number is required').max(15),
  wardenEmail: z.string().email('Invalid email address'),
  totalFloors: z.number().int().positive('Floors must be greater than 0'),
  totalCapacity: z.number().int().positive('Capacity must be greater than 0'),
});

export type CreateHostelBlockFormValues = z.infer<typeof createHostelBlockSchema>;

export const createHostelRoomSchema = z.object({
  blockId: z.string().min(1, 'Block is required'),
  roomNumber: z.string().min(1, 'Room number is required').max(20),
  floor: z.number().int().nonnegative('Floor cannot be negative'),
  type: z.nativeEnum(RoomType, { errorMap: () => ({ message: 'Invalid Room Type' }) }),
  capacity: z.number().int().positive('Capacity must be greater than 0'),
  monthlyRent: z.number().nonnegative('Rent cannot be negative'),
  hasAC: z.boolean().default(false),
  hasAttachedBath: z.boolean().default(false),
});

export type CreateHostelRoomFormValues = z.infer<typeof createHostelRoomSchema>;

export const allocateRoomSchema = z.object({
  studentId: z.string().min(1, 'Student is required'),
  roomId: z.string().min(1, 'Room is required'),
  bedNumber: z.number().int().positive('Bed number must be greater than 0'),
  allocatedDate: z.string().min(1, 'Allocated date is required'),
  validUntil: z.string().min(1, 'Valid until date is required'),
  rentAmount: z.number().nonnegative('Rent cannot be negative'),
  feePaid: z.boolean().default(false),
});

export type AllocateRoomFormValues = z.infer<typeof allocateRoomSchema>;
