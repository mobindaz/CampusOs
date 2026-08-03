export enum EventType {
  Seminar = 1,
  Workshop = 2,
  Conference = 3,
  CulturalFest = 4,
  TechFest = 5,
  SportsMeet = 6,
  GuestLecture = 7,
  Webinar = 8,
  Hackathon = 9,
  Convocation = 10,
  Orientation = 11,
  AlumniMeet = 12,
  Other = 13
}

export enum EventStatus {
  Draft = 1,
  Published = 2,
  Ongoing = 3,
  Completed = 4,
  Cancelled = 5,
  Postponed = 6
}

export enum RegistrationStatus {
  Registered = 1,
  Attended = 2,
  Absent = 3,
  Cancelled = 4,
  Waitlisted = 5
}

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  eventType: EventType;
  status: EventStatus;
  venue: string;
  isOnline: boolean;
  meetingUrl?: string;
  startDate: string;
  endDate: string;
  maxCapacity: number;
  currentRegistrations: number;
  organizerName: string;
  organizerEmail: string;
  organizerPhone: string;
  coverImageUrl?: string;
  entryFee: number;
  tags: string[];
  departmentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  studentId: string;
  studentName: string;
  enrollmentNo: string;
  email: string;
  department: string;
  status: RegistrationStatus;
  registeredAt: string;
  attendedAt?: string;
  cancellationReason?: string;
}

export interface CreateEventRequest extends Omit<CampusEvent, 'id' | 'status' | 'currentRegistrations' | 'createdAt' | 'updatedAt'> {}
export interface UpdateEventRequest extends Partial<CreateEventRequest> {}

export interface RegisterForEventRequest {
  eventId: string;
  studentName: string;
  enrollmentNo: string;
  email: string;
  department: string;
}

export interface EventStats {
  totalEvents: number;
  upcomingEvents: number;
  ongoingEvents: number;
  completedEvents: number;
  totalRegistrations: number;
  averageAttendanceRate: number;
}

export interface EventsQueryParams {
  searchTerm?: string;
  eventType?: EventType;
  status?: EventStatus;
  departmentId?: string;
  isOnline?: boolean;
  dateFrom?: string;
  dateTo?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export const EVENT_TYPE_LABELS: Record<number, string> = {
  [EventType.Seminar]: 'Seminar',
  [EventType.Workshop]: 'Workshop',
  [EventType.Conference]: 'Conference',
  [EventType.CulturalFest]: 'Cultural Fest',
  [EventType.TechFest]: 'Tech Fest',
  [EventType.SportsMeet]: 'Sports Meet',
  [EventType.GuestLecture]: 'Guest Lecture',
  [EventType.Webinar]: 'Webinar',
  [EventType.Hackathon]: 'Hackathon',
  [EventType.Convocation]: 'Convocation',
  [EventType.Orientation]: 'Orientation',
  [EventType.AlumniMeet]: 'Alumni Meet',
  [EventType.Other]: 'Other'
};

export const EVENT_STATUS_LABELS: Record<number, string> = {
  [EventStatus.Draft]: 'Draft',
  [EventStatus.Published]: 'Published',
  [EventStatus.Ongoing]: 'Ongoing',
  [EventStatus.Completed]: 'Completed',
  [EventStatus.Cancelled]: 'Cancelled',
  [EventStatus.Postponed]: 'Postponed'
};

export const REGISTRATION_STATUS_LABELS: Record<number, string> = {
  [RegistrationStatus.Registered]: 'Registered',
  [RegistrationStatus.Attended]: 'Attended',
  [RegistrationStatus.Absent]: 'Absent',
  [RegistrationStatus.Cancelled]: 'Cancelled',
  [RegistrationStatus.Waitlisted]: 'Waitlisted'
};

export function getEventStatusColor(status: EventStatus): string {
  switch (status) {
    case EventStatus.Draft: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    case EventStatus.Published: return 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
    case EventStatus.Ongoing: return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
    case EventStatus.Completed: return 'text-green-400 bg-green-400/10 border-green-400/20';
    case EventStatus.Cancelled: return 'text-red-400 bg-red-400/10 border-red-400/20';
    case EventStatus.Postponed: return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  }
}

export function getEventTypeColor(type: EventType): string {
  switch (type) {
    case EventType.CulturalFest:
    case EventType.TechFest: return 'text-fuchsia-400 bg-fuchsia-400/10 border-fuchsia-400/20';
    case EventType.Hackathon: return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
    case EventType.Seminar:
    case EventType.Webinar: return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    default: return 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
  }
}

export function getRegistrationStatusColor(status: RegistrationStatus): string {
  switch (status) {
    case RegistrationStatus.Registered: return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    case RegistrationStatus.Attended: return 'text-green-400 bg-green-400/10 border-green-400/20';
    case RegistrationStatus.Absent: return 'text-red-400 bg-red-400/10 border-red-400/20';
    case RegistrationStatus.Cancelled: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    case RegistrationStatus.Waitlisted: return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
  }
}
