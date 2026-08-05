import axiosInstance from '../axiosInstance';
import {
  CampusEvent,
  EventRegistration,
  CreateEventRequest,
  UpdateEventRequest,
  RegisterForEventRequest,
  EventStats,
  EventsQueryParams
} from '../../types/event.types';

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export const getEvents = async (params: EventsQueryParams): Promise<PaginatedList<CampusEvent>> => {
  const { data } = await axiosInstance.get('/events', { params });
  return data;
};

export const getEventById = async (id: string): Promise<CampusEvent> => {
  const { data } = await axiosInstance.get(`/events/${id}`);
  return data;
};

export const createEvent = async (eventData: CreateEventRequest): Promise<CampusEvent> => {
  const { data } = await axiosInstance.post('/events', eventData);
  return data;
};

export const updateEvent = async (id: string, eventData: UpdateEventRequest): Promise<CampusEvent> => {
  const { data } = await axiosInstance.put(`/events/${id}`, eventData);
  return data;
};

export const deleteEvent = async (id: string): Promise<null> => {
  const { data } = await axiosInstance.delete(`/events/${id}`);
  return data;
};

export const publishEvent = async (id: string): Promise<null> => {
  const { data } = await axiosInstance.post(`/events/${id}/publish`);
  return data;
};

export const cancelEvent = async (id: string): Promise<null> => {
  const { data } = await axiosInstance.post(`/events/${id}/cancel`);
  return data;
};

export const getEventRegistrations = async (eventId: string): Promise<EventRegistration[]> => {
  const { data } = await axiosInstance.get(`/events/${eventId}/registrations`);
  return data;
};

export const registerForEvent = async (registrationData: RegisterForEventRequest): Promise<EventRegistration> => {
  const { data } = await axiosInstance.post('/events/register', registrationData);
  return data;
};

export const cancelRegistration = async (registrationId: string, reason?: string): Promise<null> => {
  const { data } = await axiosInstance.post(`/events/registrations/${registrationId}/cancel`, { reason });
  return data;
};

export const markAttendance = async (registrationId: string): Promise<null> => {
  const { data } = await axiosInstance.post(`/events/registrations/${registrationId}/attend`);
  return data;
};

export const getUpcomingEvents = async (count: number = 5): Promise<CampusEvent[]> => {
  const { data } = await axiosInstance.get('/events/upcoming', { params: { count } });
  return data;
};

export const getEventStats = async (): Promise<EventStats> => {
  const { data } = await axiosInstance.get('/events/stats');
  return data;
};

export const exportEvents = async (params: EventsQueryParams, format: 'excel' | 'pdf'): Promise<Blob> => {
  const { data } = await axiosInstance.get(`/events/export/${format}`, {
    params,
    responseType: 'blob'
  });
  return data;
};
