export interface College {
  id: string;
  name: string;
  code: string;
  address?: string;
  contactEmail?: string;
  phone?: string;
  logoUrl?: string;
  isActive: boolean;
  departmentsCount?: number;
  buildingsCount?: number;
}

export interface DepartmentHierarchy {
  id: string;
  collegeId?: string;
  collegeName?: string;
  code: string;
  name: string;
  description?: string;
  headOfDepartmentId?: string;
  headOfDepartmentName?: string;
  contactEmail?: string;
  contactPhone?: string;
  buildingName?: string;
  roomNumber?: string;
  status: number;
  totalFaculty: number;
  totalStudents: number;
  programsCount?: number;
  subjectsCount?: number;
}

export interface Program {
  id: string;
  departmentId: string;
  departmentName?: string;
  name: string;
  code: string;
  degreeType: string;
  durationYears: number;
  isActive: boolean;
}

export interface Branch {
  id: string;
  programId: string;
  programName?: string;
  name: string;
  code: string;
  description?: string;
  isActive: boolean;
}

export interface AcademicYear {
  id: string;
  yearName: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
}

export interface Semester {
  id: string;
  academicYearId: string;
  academicYearName?: string;
  programId: string;
  programName?: string;
  semesterNumber: number;
  name: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface Batch {
  id: string;
  programId: string;
  programName?: string;
  batchName: string;
  startYear: number;
  endYear: number;
  isActive: boolean;
}

export interface Section {
  id: string;
  semesterId: string;
  semesterName?: string;
  branchId?: string;
  branchName?: string;
  sectionName: string;
  capacity: number;
  isActive: boolean;
}

export interface Subject {
  id: string;
  departmentId: string;
  departmentName?: string;
  programId: string;
  programName?: string;
  semesterId?: string;
  subjectName: string;
  code: string;
  credits: number;
  subjectType: string;
  isActive: boolean;
}

export interface Building {
  id: string;
  collegeId?: string;
  collegeName?: string;
  name: string;
  code: string;
  floorsCount: number;
  classroomsCount?: number;
  isActive: boolean;
}

export interface Classroom {
  id: string;
  buildingId: string;
  buildingName?: string;
  roomNumber: string;
  capacity: number;
  roomType: string;
  amenitiesJson?: string;
  isActive: boolean;
}

export interface DynamicRole {
  id: string;
  name: string;
  description?: string;
  isSystem: boolean;
  isActive: boolean;
  parentRoleId?: string;
  departmentScopeAllowed: boolean;
  permissionsCount?: number;
  assignedUsersCount?: number;
  permissions?: string[];
}

export interface CreateRoleRequest {
  name: string;
  description?: string;
  parentRoleId?: string;
  departmentScopeAllowed?: boolean;
  permissionNames?: string[];
}

export interface ExcelMappingTemplateDto {
  id: string;
  templateName: string;
  targetEntity: 'Student' | 'Teacher' | 'Subject' | 'Department';
  mappingsJson: string;
  defaultRoleId?: string;
  defaultDepartmentId?: string;
  isActive: boolean;
}
