import { z } from 'zod';
import { EventType } from '../../../types/event.types';

export const baseEventObject = z.object({
  title: z.string().min(3, 'Title is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  eventType: z.nativeEnum(EventType),
  venue: z.string().min(1, 'Venue is required'),
  isOnline: z.boolean(),
  meetingUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  maxCapacity: z.number().min(1, 'Capacity must be at least 1'),
  organizerName: z.string().min(1, 'Organizer name is required'),
  organizerEmail: z.string().email('Invalid email address'),
  organizerPhone: z.string().min(1, 'Phone number is required'),
  coverImageUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
  entryFee: z.number().min(0, 'Entry fee cannot be negative'),
  tags: z.array(z.string()).default([]),
  departmentId: z.string().optional()
});

export const createEventSchema = baseEventObject.refine(data => {
  if (data.isOnline && !data.meetingUrl) {
    return false;
  }
  return true;
}, {
  message: 'Meeting URL is required for online events',
  path: ['meetingUrl']
}).refine(data => {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);
  return end >= start;
}, {
  message: 'End date must be after start date',
  path: ['endDate']
});

export const updateEventSchema = baseEventObject.partial();

export const registerForEventSchema = z.object({
  eventId: z.string().min(1, 'Event ID is required'),
  studentName: z.string().min(1, 'Name is required'),
  enrollmentNo: z.string().min(1, 'Enrollment number is required'),
  email: z.string().email('Invalid email address'),
  department: z.string().min(1, 'Department is required')
});

export type CreateEventFormValues = z.infer<typeof createEventSchema>;
export type UpdateEventFormValues = z.infer<typeof updateEventSchema>;
export type RegisterForEventFormValues = z.infer<typeof registerForEventSchema>;
