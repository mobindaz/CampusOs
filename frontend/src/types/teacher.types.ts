export enum Designation {
  Professor = 1,
  AssociateProfessor = 2,
  AssistantProfessor = 3,
  SeniorLecturer = 4,
  Lecturer = 5,
  VisitingFaculty = 6,
  AdjunctFaculty = 7,
  HeadOfDepartment = 8,
  Dean = 9,
  LabAssistant = 10
}

export enum TeacherStatus {
  Active = 1,
  OnLeave = 2,
  Suspended = 3,
  Resigned = 4,
  Retired = 5,
  Terminated = 6
}

export enum Qualification {
  BTech = 1,
  MTech = 2,
  MSc = 3,
  MCA = 4,
  MA = 5,
  PhD = 6,
  PostDoc = 7,
  Other = 8
}

export enum EmploymentType {
  Permanent = 1,
  Contractual = 2,
  PartTime = 3,
  Guest = 4
}

export interface TeacherListItem {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  designation: Designation;
  departmentId: string;
  departmentName: string;
  assignedDepartmentIds?: string[];
  weeklyWorkloadHours?: number;
  assignedClasses?: string[];
  timetableSchedule?: any[];
  status: TeacherStatus;
  qualification: Qualification;
  avatarUrl?: string;
  joiningDate: string;
}

export interface TeacherSubject {
  id: string;
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  semester: number;
  credits: number;
}

export interface TeacherDocument {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
  size: number;
  type: string;
}

export interface TeacherDetail extends TeacherListItem {
  middleName?: string;
  dateOfBirth: string;
  gender: number;
  aadhaarNumber?: string;
  panNumber?: string;
  specialization: string;
  experienceYears: number;
  employmentType: EmploymentType;
  salary?: number;
  officeRoom?: string;
  currentAddressLine1: string;
  currentAddressLine2?: string;
  currentCity: string;
  currentState: string;
  currentPincode: string;
  permanentAddressLine1: string;
  permanentAddressLine2?: string;
  permanentCity: string;
  permanentState: string;
  permanentPincode: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation?: string;
  bio?: string;
  subjects: TeacherSubject[];
  documents: TeacherDocument[];
}

export interface TeacherStats {
  totalTeachers: number;
  activeFaculty: number;
  phdHolders: number;
  professors: number;
  onLeave: number;
}

export interface CreateTeacherRequest extends Omit<TeacherDetail, 'id' | 'subjects' | 'documents' | 'employeeCode' | 'avatarUrl' | 'departmentName'> {}
export interface UpdateTeacherRequest extends Partial<CreateTeacherRequest> {}

export interface TeachersQueryParams {
  searchTerm?: string;
  departmentId?: string;
  status?: TeacherStatus;
  designation?: Designation;
  qualification?: Qualification;
  employmentType?: EmploymentType;
  gender?: number;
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
}

export const DESIGNATION_LABELS: Record<number, string> = {
  1: 'Professor',
  2: 'Associate Professor',
  3: 'Assistant Professor',
  4: 'Senior Lecturer',
  5: 'Lecturer',
  6: 'Visiting Faculty',
  7: 'Adjunct Faculty',
  8: 'Head of Department',
  9: 'Dean',
  10: 'Lab Assistant'
};

export const TEACHER_STATUS_LABELS: Record<number, string> = {
  1: 'Active',
  2: 'On Leave',
  3: 'Suspended',
  4: 'Resigned',
  5: 'Retired',
  6: 'Terminated'
};

export const QUALIFICATION_LABELS: Record<number, string> = {
  1: 'B.Tech',
  2: 'M.Tech',
  3: 'M.Sc',
  4: 'MCA',
  5: 'MA',
  6: 'Ph.D',
  7: 'Post-Doc',
  8: 'Other'
};

export const EMPLOYMENT_TYPE_LABELS: Record<number, string> = {
  1: 'Permanent',
  2: 'Contractual',
  3: 'Part-Time',
  4: 'Guest'
};

export function getTeacherStatusColor(status: TeacherStatus): string {
  switch (status) {
    case TeacherStatus.Active:
      return 'bg-green-500/10 text-green-500 border-green-500/20';
    case TeacherStatus.OnLeave:
      return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    case TeacherStatus.Suspended:
      return 'bg-red-500/10 text-red-500 border-red-500/20';
    case TeacherStatus.Resigned:
    case TeacherStatus.Retired:
    case TeacherStatus.Terminated:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}
