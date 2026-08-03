export enum DepartmentStatus {
  Active = 1,
  Inactive = 2,
  UnderReview = 3
}

export enum DegreeLevel {
  Undergraduate = 1,
  Postgraduate = 2,
  Doctorate = 3,
  Diploma = 4
}

export interface Department {
  id: string;
  code: string;
  name: string;
  description: string | null;
  status: DepartmentStatus;
  hodName: string;
  hodEmail: string;
  hodPhone: string;
  building: string;
  roomNumber: string;
  totalPrograms: number;
  totalFaculty: number;
  totalStudents: number;
  createdAt: string;
  updatedAt: string;
}

export interface CourseProgram {
  id: string;
  departmentId: string;
  departmentName?: string;
  code: string;
  name: string;
  degreeLevel: DegreeLevel;
  durationYears: number;
  totalSemesters: number;
  totalCredits: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDepartmentRequest {
  code: string;
  name: string;
  description?: string;
  status: DepartmentStatus;
  hodName: string;
  hodEmail: string;
  hodPhone: string;
  building: string;
  roomNumber: string;
}

export interface UpdateDepartmentRequest extends Partial<CreateDepartmentRequest> {}

export interface CreateProgramRequest {
  departmentId: string;
  code: string;
  name: string;
  degreeLevel: DegreeLevel;
  durationYears: number;
  totalSemesters: number;
  totalCredits: number;
}

export interface UpdateProgramRequest extends Partial<CreateProgramRequest> {}

export interface DepartmentStats {
  totalDepartments: number;
  totalPrograms: number;
  totalFaculty: number;
  totalStudents: number;
  activeDepartments: number;
}

export interface DepartmentsQueryParams {
  searchTerm?: string;
  status?: DepartmentStatus;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export const DEPARTMENT_STATUS_LABELS: Record<number, string> = {
  [DepartmentStatus.Active]: 'Active',
  [DepartmentStatus.Inactive]: 'Inactive',
  [DepartmentStatus.UnderReview]: 'Under Review',
};

export const DEGREE_LEVEL_LABELS: Record<number, string> = {
  [DegreeLevel.Undergraduate]: 'Undergraduate',
  [DegreeLevel.Postgraduate]: 'Postgraduate',
  [DegreeLevel.Doctorate]: 'Doctorate',
  [DegreeLevel.Diploma]: 'Diploma',
};

export function getDepartmentStatusColor(status: DepartmentStatus): string {
  switch (status) {
    case DepartmentStatus.Active:
      return 'bg-green-500/10 text-green-500 border-green-500/20';
    case DepartmentStatus.Inactive:
      return 'bg-red-500/10 text-red-500 border-red-500/20';
    case DepartmentStatus.UnderReview:
      return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    default:
      return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
  }
}

export function getDegreeLevelColor(level: DegreeLevel): string {
  switch (level) {
    case DegreeLevel.Undergraduate:
      return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
    case DegreeLevel.Postgraduate:
      return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
    case DegreeLevel.Doctorate:
      return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
    case DegreeLevel.Diploma:
      return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
    default:
      return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
  }
}
