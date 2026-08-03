import { z } from 'zod';

export const applyTCSchema = z.object({
  reasonForLeaving: z.string().min(5, 'Reason must be at least 5 characters').max(500, 'Reason too long'),
});
export type ApplyTCForm = z.infer<typeof applyTCSchema>;

export const markDueSchema = z.object({
  description: z.string().min(3, 'Description required').max(200, 'Description too long'),
  amount: z.number().min(0, 'Amount cannot be negative').optional(),
});
export type MarkDueForm = z.infer<typeof markDueSchema>;

export const resolveDueSchema = z.object({
  resolutionRemarks: z.string().max(200, 'Remarks too long').optional(),
});
export type ResolveDueForm = z.infer<typeof resolveDueSchema>;

export const clearStageSchema = z.object({
  remarks: z.string().max(200, 'Remarks too long').optional(),
});
export type ClearStageForm = z.infer<typeof clearStageSchema>;

export const issueTCSchema = z.object({
  characterAndConduct: z.string().min(2, 'Required').max(100, 'Too long'),
});
export type IssueTCForm = z.infer<typeof issueTCSchema>;

export const workflowConfigSchema = z.object({
  activeStagesJson: z.string().min(2, 'Required'),
  isActive: z.boolean(),
});
export type WorkflowConfigForm = z.infer<typeof workflowConfigSchema>;
