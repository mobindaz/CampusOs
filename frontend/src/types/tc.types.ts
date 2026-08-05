export enum TCStatus {
  Applied = 1,
  InClearance = 2,
  DuesPending = 3,
  ClearanceCompleted = 4,
  Approved = 5,
  Issued = 6,
  Cancelled = 7
}

export enum ClearanceStageType {
  Library = 1,
  Hostel = 2,
  Exam = 3,
  Fee = 4,
  Department = 5,
  Principal = 6,
  Custom = 7
}

export enum StageStatus {
  Pending = 1,
  Cleared = 2,
  DueMarked = 3,
  Bypassed = 4
}

export interface TCApplication {
  id: string;
  certificateNumber?: string;
  studentId: string;
  studentEnrollmentNumber: string;
  studentName: string;
  departmentName: string;
  courseName: string;
  academicYear: string;
  reasonForLeaving: string;
  characterAndConduct?: string;
  dateOfApplication: string;
  dateOfIssue?: string;
  status: TCStatus;
  digitalSignatureHash?: string;
  verificationQrCodeUrl?: string;
  pendingDuesCount: number;
  stages: TCClearanceStage[];
  dues: TCDue[];
  historyLogs: TCHistoryLog[];
}

export interface TCClearanceStage {
  id: string;
  stageType: ClearanceStageType;
  stageTypeLabel: string;
  stageName: string;
  stepOrder: number;
  isMandatory: boolean;
  status: StageStatus;
  statusLabel: string;
  approverUserId?: string;
  approverName?: string;
  processedAt?: string;
  remarks?: string;
}

export interface TCDue {
  id: string;
  stageType: ClearanceStageType;
  stageTypeLabel: string;
  description: string;
  amount?: number;
  markedByUserId: string;
  markedByName: string;
  markedAt: string;
  isResolved: boolean;
  resolvedAt?: string;
  resolvedByUserId?: string;
  resolvedByName?: string;
  resolutionRemarks?: string;
}

export interface TCHistoryLog {
  id: string;
  action: string;
  performedByUserId: string;
  performedByName: string;
  timestamp: string;
  details?: string;
}

export interface TCWorkflowConfig {
  id: string;
  departmentId?: string;
  departmentName?: string;
  workflowName: string;
  activeStagesJson: string; // JSON string of configured stages
  isActive: boolean;
}

export interface TCVerification {
  isValid: boolean;
  certificateNumber?: string;
  studentName?: string;
  studentEnrollmentNumber?: string;
  departmentName?: string;
  courseName?: string;
  dateOfIssue?: string;
  digitalSignatureHash?: string;
  verifiedAt: string;
}

export interface TCStats {
  totalApplications: number;
  inClearanceCount: number;
  duesPendingCount: number;
  approvedCount: number;
  issuedCount: number;
  averageProcessingDays: number;
}

export const TC_STATUS_LABELS: Record<TCStatus, string> = {
  [TCStatus.Applied]: 'Applied',
  [TCStatus.InClearance]: 'In Clearance',
  [TCStatus.DuesPending]: 'Dues Pending',
  [TCStatus.ClearanceCompleted]: 'Clearance Completed',
  [TCStatus.Approved]: 'Approved',
  [TCStatus.Issued]: 'Issued',
  [TCStatus.Cancelled]: 'Cancelled',
};

export const CLEARANCE_STAGE_LABELS: Record<ClearanceStageType, string> = {
  [ClearanceStageType.Library]: 'Library',
  [ClearanceStageType.Hostel]: 'Hostel',
  [ClearanceStageType.Exam]: 'Exam',
  [ClearanceStageType.Fee]: 'Fee',
  [ClearanceStageType.Department]: 'Department',
  [ClearanceStageType.Principal]: 'Principal',
  [ClearanceStageType.Custom]: 'Custom',
};

export const STAGE_STATUS_LABELS: Record<StageStatus, string> = {
  [StageStatus.Pending]: 'Pending',
  [StageStatus.Cleared]: 'Cleared',
  [StageStatus.DueMarked]: 'Due Marked',
  [StageStatus.Bypassed]: 'Bypassed',
};

export function getTCStatusColor(status: TCStatus): string {
  switch (status) {
    case TCStatus.Applied: return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case TCStatus.InClearance: return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
    case TCStatus.DuesPending: return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
    case TCStatus.ClearanceCompleted: return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
    case TCStatus.Approved: return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
    case TCStatus.Issued: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case TCStatus.Cancelled: return 'bg-red-500/10 text-red-500 border-red-500/20';
    default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
  }
}

export function getStageStatusColor(status: StageStatus): string {
  switch (status) {
    case StageStatus.Pending: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    case StageStatus.Cleared: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case StageStatus.DueMarked: return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
    case StageStatus.Bypassed: return 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20';
    default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
  }
}

export function getStageIcon(stageType: ClearanceStageType): string {
  switch (stageType) {
    case ClearanceStageType.Library: return 'BookOpen';
    case ClearanceStageType.Hostel: return 'Home';
    case ClearanceStageType.Exam: return 'FileText';
    case ClearanceStageType.Fee: return 'DollarSign';
    case ClearanceStageType.Department: return 'Building';
    case ClearanceStageType.Principal: return 'Award';
    default: return 'Circle';
  }
}

// Compatibility Aliases
export type TcApplication = TCApplication;
export type TcStats = TCStats;
export type TcStepStatus = StageStatus;
export type TcApplicationStep = TCClearanceStage;
export type TcApprovalHistory = TCHistoryLog;
export type TcApprovalAction = TCHistoryLog;
export type TcWorkflowTemplate = TCWorkflowConfig;
export const getTcStepStatusColor = getStageStatusColor;

