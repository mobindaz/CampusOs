import axiosInstance from '../axiosInstance';
import { 
  Notification, NotificationRecipient, NotificationTemplate, 
  CreateNotificationRequest, NotificationStats, UnreadCount, 
  NotificationsQueryParams, UserNotificationsQueryParams 
} from '../../types/notification.types';

export interface PaginatedList<T> { items: T[]; totalCount: number; pageNumber: number; totalPages: number; }

export const getNotifications = async (params: NotificationsQueryParams): Promise<PaginatedList<Notification>> => {
  const { data } = await axiosInstance.get('/api/notifications', { params });
  return data;
};

export const getNotificationById = async (id: string): Promise<Notification> => {
  const { data } = await axiosInstance.get(`/api/notifications/${id}`);
  return data;
};

export const createNotification = async (payload: CreateNotificationRequest): Promise<Notification> => {
  const { data } = await axiosInstance.post('/api/notifications', payload);
  return data;
};

export const deleteNotification = async (id: string): Promise<null> => {
  const { data } = await axiosInstance.delete(`/api/notifications/${id}`);
  return data;
};

export const getUserNotifications = async (userId: string, params: UserNotificationsQueryParams): Promise<PaginatedList<NotificationRecipient>> => {
  const { data } = await axiosInstance.get(`/api/users/${userId}/notifications`, { params });
  return data;
};

export const getUnreadCount = async (userId: string): Promise<UnreadCount> => {
  const { data } = await axiosInstance.get(`/api/users/${userId}/notifications/unread-count`);
  return data;
};

export const markAsRead = async (recipientId: string): Promise<null> => {
  const { data } = await axiosInstance.put(`/api/notifications/recipients/${recipientId}/read`);
  return data;
};

export const markAllAsRead = async (userId: string): Promise<{ count: number }> => {
  const { data } = await axiosInstance.put(`/api/users/${userId}/notifications/read-all`);
  return data;
};

export const archiveNotification = async (recipientId: string): Promise<null> => {
  const { data } = await axiosInstance.put(`/api/notifications/recipients/${recipientId}/archive`);
  return data;
};

export const dismissNotification = async (recipientId: string): Promise<null> => {
  const { data } = await axiosInstance.put(`/api/notifications/recipients/${recipientId}/dismiss`);
  return data;
};

export const getTemplates = async (): Promise<NotificationTemplate[]> => {
  const { data } = await axiosInstance.get('/api/notifications/templates');
  return data;
};

export const createTemplate = async (payload: Partial<NotificationTemplate>): Promise<NotificationTemplate> => {
  const { data } = await axiosInstance.post('/api/notifications/templates', payload);
  return data;
};

export const updateTemplate = async (id: string, payload: Partial<NotificationTemplate>): Promise<NotificationTemplate> => {
  const { data } = await axiosInstance.put(`/api/notifications/templates/${id}`, payload);
  return data;
};

export const getStats = async (): Promise<NotificationStats> => {
  const { data } = await axiosInstance.get('/api/notifications/stats');
  return data;
};

export const exportNotifications = async (params: NotificationsQueryParams): Promise<Blob> => {
  const { data } = await axiosInstance.get('/api/notifications/export', { params, responseType: 'blob' });
  return data;
};
