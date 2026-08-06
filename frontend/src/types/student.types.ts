export enum Gender { Male = 1, Female = 2, Other = 3, PreferNotToSay = 4 }
export enum BloodGroup { APositive=1, ANegative=2, BPositive=3, BNegative=4, ABPositive=5, ABNegative=6, OPositive=7, ONegative=8, Unknown=9 }
export enum StudentStatus { Active=1, Inactive=2, Graduated=3, DroppedOut=4, Suspended=5, OnLeave=6, Transferred=7 }
export enum AdmissionType { Regular=1, LateralEntry=2, Transfer=3, NRI=4, Management=5 }
export enum Category { General=1, OBC=2, SC=3, ST=4, EWS=5, Other=6 }

export interface StudentListItem {
  id: string;
  enrollmentNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  departmentId: string;
  departmentName: string;
  collegeId?: string;
  collegeName?: string;
  programId?: string;
  programName: string;
  semesterId?: string;
  semester: number;
  sectionId?: string;
  section?: string;
  batchId?: string;
  academicYearId?: string;
  academicYear?: string;
  customFields?: Record<string, any>;
  status: StudentStatus;
  gender: Gender;
  avatarUrl?: string;
}

export interface StudentDetail extends StudentListItem {
  dateOfBirth: string;
  bloodGroup: BloodGroup;
  category: Category;
  religion?: string;
  aadhaarNumber?: string;
  panNumber?: string;
  admissionDate: string;
  admissionType: AdmissionType;
  academicYear: string;
  section?: string;
  rollNumber?: string;
  currentAddress: string;
  currentCity: string;
  currentState: string;
  currentPincode: string;
  permanentAddress: string;
  permanentCity: string;
  permanentState: string;
  permanentPincode: string;
  fatherName: string;
  fatherPhone: string;
  fatherOccupation?: string;
  motherName: string;
  motherPhone: string;
  motherOccupation?: string;
  localGuardianName?: string;
  localGuardianPhone?: string;
  isHostelResident: boolean;
  isTransportUser: boolean;
  hasScholarship: boolean;
}

export interface StudentDocument {
  id: string;
  studentId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  url: string;
  uploadedAt: string;
}

export interface StudentStats {
  totalStudents: number;
  activeStudents: number;
  hostelResidents: number;
  newThisMonth: number;
  genderDistribution: Record<string, number>;
  statusDistribution: Record<string, number>;
}

export interface StudentExport {
  format: 'excel' | 'pdf';
}

export interface CreateStudentRequest extends Omit<StudentDetail, 'id' | 'departmentName' | 'avatarUrl' | 'status' | 'enrollmentNumber'> {
  status?: StudentStatus;
  enrollmentNumber?: string;
}
export interface UpdateStudentRequest extends Partial<CreateStudentRequest> {}

export interface StudentsQueryParams {
  searchTerm?: string;
  departmentId?: string;
  status?: StudentStatus;
  gender?: Gender;
  semester?: number;
  academicYear?: string;
  admissionType?: AdmissionType;
  category?: Category;
  isHostelResident?: boolean;
  isTransportUser?: boolean;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export const GENDER_LABELS: Record<number, string> = {
  [Gender.Male]: 'Male',
  [Gender.Female]: 'Female',
  [Gender.Other]: 'Other',
  [Gender.PreferNotToSay]: 'Prefer Not To Say',
};

export const BLOOD_GROUP_LABELS: Record<number, string> = {
  [BloodGroup.APositive]: 'A+',
  [BloodGroup.ANegative]: 'A-',
  [BloodGroup.BPositive]: 'B+',
  [BloodGroup.BNegative]: 'B-',
  [BloodGroup.ABPositive]: 'AB+',
  [BloodGroup.ABNegative]: 'AB-',
  [BloodGroup.OPositive]: 'O+',
  [BloodGroup.ONegative]: 'O-',
  [BloodGroup.Unknown]: 'Unknown',
};

export const STATUS_LABELS: Record<number, string> = {
  [StudentStatus.Active]: 'Active',
  [StudentStatus.Inactive]: 'Inactive',
  [StudentStatus.Graduated]: 'Graduated',
  [StudentStatus.DroppedOut]: 'Dropped Out',
  [StudentStatus.Suspended]: 'Suspended',
  [StudentStatus.OnLeave]: 'On Leave',
  [StudentStatus.Transferred]: 'Transferred',
};

export const ADMISSION_TYPE_LABELS: Record<number, string> = {
  [AdmissionType.Regular]: 'Regular',
  [AdmissionType.LateralEntry]: 'Lateral Entry',
  [AdmissionType.Transfer]: 'Transfer',
  [AdmissionType.NRI]: 'NRI',
  [AdmissionType.Management]: 'Management',
};

export const CATEGORY_LABELS: Record<number, string> = {
  [Category.General]: 'General',
  [Category.OBC]: 'OBC',
  [Category.SC]: 'SC',
  [Category.ST]: 'ST',
  [Category.EWS]: 'EWS',
  [Category.Other]: 'Other',
};

export function getStatusColor(status: StudentStatus): string {
  switch (status) {
    case StudentStatus.Active:
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case StudentStatus.Inactive:
    case StudentStatus.OnLeave:
      return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case StudentStatus.Suspended:
    case StudentStatus.DroppedOut:
      return 'bg-red-500/10 text-red-400 border-red-500/20';
    case StudentStatus.Graduated:
    case StudentStatus.Transferred:
      return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    default:
      return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  }
}
