export enum ComplaintCategory {
  Academic = 1,
  Hostel = 2,
  Maintenance = 3,
  IT_Network = 4,
  Library = 5,
  Transport = 6,
  Cafeteria = 7,
  Ragging_Harassment = 8,
  Finance_Fee = 9,
  Other = 10
}

export enum ComplaintPriority {
  Low = 1,
  Medium = 2,
  High = 3,
  Urgent = 4
}

export enum ComplaintStatus {
  Open = 1,
  InProgress = 2,
  PendingInfo = 3,
  Resolved = 4,
  Rejected = 5,
  Closed = 6
}

export interface ComplaintListItem {
  id: string;
  ticketNumber: string;
  title: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  complainantName: string | null;
  complainantId: string | null;
  assignedToName: string | null;
  isAnonymous: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ComplaintTimelineEvent {
  id: string;
  action: string;
  performedBy: string;
  details: string;
  createdAt: string;
}

export interface ComplaintComment {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  isInternal: boolean;
  createdAt: string;
}

export interface ComplaintDetail extends ComplaintListItem {
  description: string;
  attachmentUrl: string | null;
  resolutionSummary: string | null;
  comments: ComplaintComment[];
  timeline: ComplaintTimelineEvent[];
}

export interface FileComplaintRequest {
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  isAnonymous: boolean;
  attachmentUrl?: string;
}

export interface UpdateComplaintStatusRequest {
  status: ComplaintStatus;
  resolutionSummary?: string;
}

export interface AssignComplaintRequest {
  assignedToUserId: string;
}

export interface AddCommentRequest {
  content: string;
  isInternal: boolean;
}

export interface ComplaintStats {
  totalOpen: number;
  inProgress: number;
  resolved: number;
  resolvedRatePercent: number;
  urgentAlerts: number;
}

export interface ComplaintsQueryParams {
  searchTerm?: string;
  category?: ComplaintCategory;
  priority?: ComplaintPriority;
  status?: ComplaintStatus;
  complainantId?: string;
  assignedToUserId?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  totalPages: number;
}

export const COMPLAINT_CATEGORY_LABELS: Record<number, string> = {
  [ComplaintCategory.Academic]: 'Academic',
  [ComplaintCategory.Hostel]: 'Hostel',
  [ComplaintCategory.Maintenance]: 'Maintenance',
  [ComplaintCategory.IT_Network]: 'IT/Network',
  [ComplaintCategory.Library]: 'Library',
  [ComplaintCategory.Transport]: 'Transport',
  [ComplaintCategory.Cafeteria]: 'Cafeteria',
  [ComplaintCategory.Ragging_Harassment]: 'Ragging & Harassment',
  [ComplaintCategory.Finance_Fee]: 'Finance/Fee',
  [ComplaintCategory.Other]: 'Other'
};

export const COMPLAINT_PRIORITY_LABELS: Record<number, string> = {
  [ComplaintPriority.Low]: 'Low',
  [ComplaintPriority.Medium]: 'Medium',
  [ComplaintPriority.High]: 'High',
  [ComplaintPriority.Urgent]: 'Urgent'
};

export const COMPLAINT_STATUS_LABELS: Record<number, string> = {
  [ComplaintStatus.Open]: 'Open',
  [ComplaintStatus.InProgress]: 'In Progress',
  [ComplaintStatus.PendingInfo]: 'Pending Info',
  [ComplaintStatus.Resolved]: 'Resolved',
  [ComplaintStatus.Rejected]: 'Rejected',
  [ComplaintStatus.Closed]: 'Closed'
};

export function getComplaintStatusColor(status: ComplaintStatus): string {
  switch (status) {
    case ComplaintStatus.Open: return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
    case ComplaintStatus.InProgress: return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
    case ComplaintStatus.PendingInfo: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case ComplaintStatus.Resolved: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case ComplaintStatus.Rejected: return 'bg-red-500/10 text-red-500 border-red-500/20';
    case ComplaintStatus.Closed: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}

export function getComplaintPriorityColor(priority: ComplaintPriority): string {
  switch (priority) {
    case ComplaintPriority.Low: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case ComplaintPriority.Medium: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case ComplaintPriority.High: return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
    case ComplaintPriority.Urgent: return 'bg-red-500/10 text-red-500 border-red-500/20 animate-pulse';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}
