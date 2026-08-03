export enum AttendanceStatus {
  Present = 1,
  Absent = 2,
  Late = 3,
  HalfDay = 4,
  Excused = 5,
  OnLeave = 6
}

export enum AttendanceType {
  ClassLecture = 1,
  LabSession = 2,
  Event = 3,
  Exam = 4,
  DailyGeneral = 5
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  courseId?: string;
  courseName?: string;
  date: string;
  status: AttendanceStatus;
  type: AttendanceType;
  remarks?: string;
  recordedBy: string;
  recordedAt: string;
}

export interface MarkAttendanceRequest {
  studentId: string;
  date: string;
  status: AttendanceStatus;
  type: AttendanceType;
  courseId?: string;
  section?: string;
  remarks?: string;
}

export interface StudentAttendanceItem {
  studentId: string;
  status: AttendanceStatus;
  remarks?: string;
}

export interface BulkMarkAttendanceRequest {
  date: string;
  type: AttendanceType;
  courseId?: string;
  section?: string;
  departmentId?: string;
  academicYear?: string;
  attendances: StudentAttendanceItem[];
}

export interface AttendanceSummary {
  studentId: string;
  totalClasses: number;
  presentClasses: number;
  absentClasses: number;
  lateClasses: number;
  attendancePercentage: number;
}

export interface AttendanceShortage {
  studentId: string;
  studentName: string;
  studentRollNo: string;
  courseId?: string;
  courseName?: string;
  totalClasses: number;
  attendedClasses: number;
  percentage: number;
}

export interface AttendanceStats {
  totalStudents: number;
  presentToday: number;
  absentToday: number;
  lateToday: number;
  shortageCount: number;
}

export interface AttendanceQueryParams {
  searchTerm?: string;
  studentId?: string;
  departmentId?: string;
  courseId?: string;
  section?: string;
  academicYear?: string;
  status?: AttendanceStatus;
  type?: AttendanceType;
  dateFrom?: string;
  dateTo?: string;
  isShortageOnly?: boolean;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export const ATTENDANCE_STATUS_LABELS: Record<number, string> = {
  [AttendanceStatus.Present]: 'Present',
  [AttendanceStatus.Absent]: 'Absent',
  [AttendanceStatus.Late]: 'Late',
  [AttendanceStatus.HalfDay]: 'Half Day',
  [AttendanceStatus.Excused]: 'Excused',
  [AttendanceStatus.OnLeave]: 'On Leave'
};

export const ATTENDANCE_TYPE_LABELS: Record<number, string> = {
  [AttendanceType.ClassLecture]: 'Class Lecture',
  [AttendanceType.LabSession]: 'Lab Session',
  [AttendanceType.Event]: 'Event',
  [AttendanceType.Exam]: 'Exam',
  [AttendanceType.DailyGeneral]: 'Daily General'
};

export function getAttendanceStatusColor(status: AttendanceStatus): string {
  switch (status) {
    case AttendanceStatus.Present: return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    case AttendanceStatus.Absent: return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    case AttendanceStatus.Late: return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    case AttendanceStatus.HalfDay: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    case AttendanceStatus.Excused: return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
    case AttendanceStatus.OnLeave: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
  }
}
