import { z } from 'zod';
import { NotificationType, NotificationPriority, NotificationChannel, NotificationTargetType } from '../../../types/notification.types';

export const createNotificationSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title is too long"),
  message: z.string().min(5, "Message must be at least 5 characters"),
  notificationType: z.nativeEnum(NotificationType),
  priority: z.nativeEnum(NotificationPriority),
  channel: z.nativeEnum(NotificationChannel),
  targetType: z.nativeEnum(NotificationTargetType),
  targetId: z.string().optional(),
  actionUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  scheduledAt: z.string().optional(),
  expiresAt: z.string().optional()
}).refine(data => {
  if ([NotificationTargetType.Individual, NotificationTargetType.Role, NotificationTargetType.Department].includes(data.targetType)) {
    return !!data.targetId;
  }
  return true;
}, { message: "Target ID is required for this Target Type", path: ["targetId"] });

export const templateSchema = z.object({
  templateCode: z.string().min(2, "Code is required"),
  templateName: z.string().min(3, "Name is required"),
  subject: z.string().min(3, "Subject is required"),
  body: z.string().min(5, "Body is required"),
  notificationType: z.nativeEnum(NotificationType),
  channel: z.nativeEnum(NotificationChannel),
  isActive: z.boolean().default(true)
});

export type CreateNotificationFormValues = z.infer<typeof createNotificationSchema>;
export type TemplateFormValues = z.infer<typeof templateSchema>;
