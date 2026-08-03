export enum PlacementDriveStatus {
  Upcoming = 1,
  RegistrationOpen = 2,
  Ongoing = 3,
  Completed = 4,
  Cancelled = 5
}

export enum ApplicationStatus {
  Applied = 1,
  Shortlisted = 2,
  InTechnicalRound = 3,
  InHRRound = 4,
  Selected = 5,
  Rejected = 6,
  OfferAccepted = 7,
  OfferDeclined = 8
}

export enum CompanyTier {
  Tier1 = 1,
  Tier2 = 2,
  Tier3 = 3,
  Startup = 4,
  MNC = 5
}

export interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
  industry: string;
  tier: CompanyTier;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  about?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlacementDrive {
  id: string;
  companyId: string;
  company: Company;
  title: string;
  jobRole: string;
  description: string;
  ctcLpa: number;
  baseLpa?: number;
  bonusLpa?: number;
  minCgpa: number;
  min10thPercentage?: number;
  min12thPercentage?: number;
  allowedBranches: string[];
  backlogsAllowed: number;
  driveDate: string;
  registrationDeadline: string;
  status: PlacementDriveStatus;
  location: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentPlacementApplication {
  id: string;
  studentId: string;
  studentName: string;
  studentCgpa: number;
  studentBranch: string;
  resumeUrl: string;
  placementDriveId: string;
  placementDrive: PlacementDrive;
  status: ApplicationStatus;
  offeredCtcLpa?: number;
  notes?: string;
  appliedAt: string;
  updatedAt: string;
}

export interface CreateCompanyRequest {
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
  industry: string;
  tier: CompanyTier;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  about?: string;
}

export interface CreatePlacementDriveRequest {
  companyId: string;
  title: string;
  jobRole: string;
  description: string;
  ctcLpa: number;
  baseLpa?: number;
  bonusLpa?: number;
  minCgpa: number;
  min10thPercentage?: number;
  min12thPercentage?: number;
  allowedBranches: string[];
  backlogsAllowed: number;
  driveDate: string;
  registrationDeadline: string;
  status: PlacementDriveStatus;
  location: string;
}

export interface ApplyForDriveRequest {
  resumeUrl: string;
  agreementAccepted: boolean;
}

export interface UpdateApplicationStatusRequest {
  status: ApplicationStatus;
  offeredCtcLpa?: number;
  notes?: string;
}

export interface PlacementStats {
  highestPackageLpa: number;
  averagePackageLpa: number;
  totalStudentsPlaced: number;
  partnerCompaniesVisited: number;
  totalOngoingDrives: number;
}

export interface PlacementDrivesQueryParams {
  searchTerm?: string;
  companyId?: string;
  status?: PlacementDriveStatus;
  minCTC?: number;
  minCGPA?: number;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export interface PlacementApplicationsQueryParams {
  driveId?: string;
  studentId?: string;
  status?: ApplicationStatus;
  pageNumber?: number;
  pageSize?: number;
}

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export const DRIVE_STATUS_LABELS: Record<number, string> = {
  1: 'Upcoming',
  2: 'Registration Open',
  3: 'Ongoing',
  4: 'Completed',
  5: 'Cancelled'
};

export const APPLICATION_STATUS_LABELS: Record<number, string> = {
  1: 'Applied',
  2: 'Shortlisted',
  3: 'In Technical Round',
  4: 'In HR Round',
  5: 'Selected',
  6: 'Rejected',
  7: 'Offer Accepted',
  8: 'Offer Declined'
};

export const COMPANY_TIER_LABELS: Record<number, string> = {
  1: 'Tier 1',
  2: 'Tier 2',
  3: 'Tier 3',
  4: 'Startup',
  5: 'MNC'
};

export function getDriveStatusColor(status: PlacementDriveStatus): string {
  switch (status) {
    case PlacementDriveStatus.Upcoming: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case PlacementDriveStatus.RegistrationOpen: return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    case PlacementDriveStatus.Ongoing: return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
    case PlacementDriveStatus.Completed: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case PlacementDriveStatus.Cancelled: return 'bg-red-500/10 text-red-400 border-red-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}

export function getApplicationStatusColor(status: ApplicationStatus): string {
  switch (status) {
    case ApplicationStatus.Applied: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case ApplicationStatus.Shortlisted: return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
    case ApplicationStatus.InTechnicalRound:
    case ApplicationStatus.InHRRound: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case ApplicationStatus.Selected:
    case ApplicationStatus.OfferAccepted: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case ApplicationStatus.Rejected:
    case ApplicationStatus.OfferDeclined: return 'bg-red-500/10 text-red-400 border-red-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}
