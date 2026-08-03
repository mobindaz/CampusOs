import { z } from 'zod';
import { ComplaintCategory, ComplaintPriority, ComplaintStatus } from '../../../types/complaint.types';

export const fileComplaintSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(100, 'Title is too long'),
  description: z.string().min(20, 'Please provide more details (minimum 20 characters)'),
  category: z.nativeEnum(ComplaintCategory, { errorMap: () => ({ message: 'Please select a valid category' }) }),
  priority: z.nativeEnum(ComplaintPriority, { errorMap: () => ({ message: 'Please select priority' }) }),
  isAnonymous: z.boolean().default(false),
  attachmentUrl: z.string().url('Must be a valid URL').optional().or(z.literal(''))
});

export type FileComplaintFormData = z.infer<typeof fileComplaintSchema>;

export const addCommentSchema = z.object({
  content: z.string().min(1, 'Comment cannot be empty').max(1000, 'Comment too long'),
  isInternal: z.boolean().default(false)
});

export type AddCommentFormData = z.infer<typeof addCommentSchema>;

export const updateStatusSchema = z.object({
  status: z.nativeEnum(ComplaintStatus),
  resolutionSummary: z.string().max(1000, 'Resolution summary too long').optional()
}).refine(data => {
  if ((data.status === ComplaintStatus.Resolved || data.status === ComplaintStatus.Rejected) && (!data.resolutionSummary || data.resolutionSummary.length < 10)) {
    return false;
  }
  return true;
}, {
  message: 'Resolution summary is required (min 10 chars) for Resolved or Rejected status',
  path: ['resolutionSummary']
});

export type UpdateStatusFormData = z.infer<typeof updateStatusSchema>;
