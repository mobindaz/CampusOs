export enum NotificationType {
  Info = 1, Success = 2, Warning = 3, Error = 4,
  Announcement = 5, Reminder = 6, Alert = 7
}

export enum NotificationPriority {
  Low = 1, Normal = 2, High = 3, Urgent = 4
}

export enum NotificationChannel {
  InApp = 1, Email = 2, SMS = 3, Push = 4
}

export enum NotificationTargetType {
  Individual = 1, Role = 2, Department = 3,
  AllStudents = 4, AllFaculty = 5, Everyone = 6
}

export interface Notification {
  id: string; title: string; message: string;
  notificationType: NotificationType; priority: NotificationPriority;
  channel: NotificationChannel; targetType: NotificationTargetType;
  targetId?: string; targetName?: string;
  senderUserId: string; senderName: string;
  actionUrl?: string; scheduledAt?: string; sentAt?: string;
  expiresAt?: string; isBroadcast: boolean; isExpired: boolean;
  recipientCount: number; createdAt: string;
}

export interface NotificationRecipient {
  id: string; notificationId: string;
  notificationTitle: string; notificationMessage: string;
  notificationType: NotificationType; priority: NotificationPriority;
  actionUrl?: string; userId: string; userName: string; userEmail: string;
  isRead: boolean; readAt?: string; isArchived: boolean;
  archivedAt?: string; isDismissed: boolean; dismissedAt?: string;
  createdAt: string;
}

export interface NotificationTemplate {
  id: string; templateCode: string; templateName: string;
  subject: string; body: string; notificationType: NotificationType;
  channel: NotificationChannel; isActive: boolean;
}

export interface CreateNotificationRequest {
  title: string; message: string; notificationType: NotificationType;
  priority: NotificationPriority; channel: NotificationChannel;
  targetType: NotificationTargetType; targetId?: string;
  actionUrl?: string; scheduledAt?: string; expiresAt?: string;
}

export interface NotificationStats {
  totalNotifications: number; totalSentToday: number;
  totalUnreadGlobal: number; totalBroadcasts: number;
  channelDistribution: Record<string, number>;
  priorityDistribution: Record<string, number>;
}

export interface UnreadCount { userId: string; unreadCount: number; }

export interface NotificationsQueryParams {
  searchTerm?: string; notificationType?: NotificationType;
  priority?: NotificationPriority; channel?: NotificationChannel;
  targetType?: NotificationTargetType; dateFrom?: string; dateTo?: string;
  pageNumber?: number; pageSize?: number; sortBy?: string; sortDescending?: boolean;
}

export interface UserNotificationsQueryParams {
  isRead?: boolean; isArchived?: boolean; pageNumber?: number; pageSize?: number;
}

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  [NotificationType.Info]: 'Info', [NotificationType.Success]: 'Success',
  [NotificationType.Warning]: 'Warning', [NotificationType.Error]: 'Error',
  [NotificationType.Announcement]: 'Announcement', [NotificationType.Reminder]: 'Reminder',
  [NotificationType.Alert]: 'Alert'
};

export const PRIORITY_LABELS: Record<NotificationPriority, string> = {
  [NotificationPriority.Low]: 'Low', [NotificationPriority.Normal]: 'Normal',
  [NotificationPriority.High]: 'High', [NotificationPriority.Urgent]: 'Urgent'
};

export const CHANNEL_LABELS: Record<NotificationChannel, string> = {
  [NotificationChannel.InApp]: 'In-App', [NotificationChannel.Email]: 'Email',
  [NotificationChannel.SMS]: 'SMS', [NotificationChannel.Push]: 'Push'
};

export const TARGET_TYPE_LABELS: Record<NotificationTargetType, string> = {
  [NotificationTargetType.Individual]: 'Individual', [NotificationTargetType.Role]: 'Role',
  [NotificationTargetType.Department]: 'Department', [NotificationTargetType.AllStudents]: 'All Students',
  [NotificationTargetType.AllFaculty]: 'All Faculty', [NotificationTargetType.Everyone]: 'Everyone'
};

export function getNotificationTypeColor(type: NotificationType): string {
  switch(type) {
    case NotificationType.Success: return 'text-green-500';
    case NotificationType.Warning: return 'text-amber-500';
    case NotificationType.Error: case NotificationType.Alert: return 'text-red-500';
    case NotificationType.Announcement: return 'text-purple-500';
    default: return 'text-cyan-500';
  }
}

export function getPriorityColor(priority: NotificationPriority): string {
  switch(priority) {
    case NotificationPriority.Low: return 'bg-gray-500 text-white';
    case NotificationPriority.Normal: return 'bg-blue-500 text-white';
    case NotificationPriority.High: return 'bg-amber-500 text-white';
    case NotificationPriority.Urgent: return 'bg-red-500 text-white animate-pulse';
    default: return 'bg-gray-500 text-white';
  }
}

export function getChannelColor(channel: NotificationChannel): string {
  switch(channel) {
    case NotificationChannel.Email: return 'bg-indigo-500 text-white';
    case NotificationChannel.SMS: return 'bg-emerald-500 text-white';
    case NotificationChannel.Push: return 'bg-fuchsia-500 text-white';
    default: return 'bg-slate-600 text-white';
  }
}

export function getNotificationTypeIcon(type: NotificationType): string {
  switch(type) {
    case NotificationType.Success: return 'CheckCircle';
    case NotificationType.Warning: return 'AlertTriangle';
    case NotificationType.Error: return 'XCircle';
    case NotificationType.Announcement: return 'Megaphone';
    case NotificationType.Reminder: return 'Clock';
    case NotificationType.Alert: return 'BellRing';
    default: return 'Info';
  }
}
