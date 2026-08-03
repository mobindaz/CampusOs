export enum ExamType {
  MidTerm = 1,
  FinalExam = 2,
  Quiz = 3,
  Assignment = 4,
  Practical = 5,
  Viva = 6,
  Supplementary = 7
}

export enum ExamStatus {
  Scheduled = 1,
  Ongoing = 2,
  Completed = 3,
  Cancelled = 4,
  ResultsPublished = 5
}

export enum Grade {
  APlus = 1,
  A = 2,
  BPlus = 3,
  B = 4,
  C = 5,
  D = 6,
  F = 7
}

export interface ExamListItem {
  id: string;
  title: string;
  type: ExamType;
  courseId: string;
  courseCode: string;
  courseName: string;
  departmentId: string;
  departmentName: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  totalMarks: number;
  passingMarks: number;
  status: ExamStatus;
  semester: number;
  academicYear: string;
}

export interface ExamDetail extends ExamListItem {
  instructions: string;
  invigilatorId?: string;
  invigilatorName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  studentRollNumber: string;
  studentName: string;
  marksObtained: number;
  grade: Grade;
  isPassed: boolean;
  remarks?: string;
}

export interface CreateExamRequest {
  title: string;
  type: ExamType;
  courseId: string;
  departmentId: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  totalMarks: number;
  passingMarks: number;
  semester: number;
  academicYear: string;
  instructions?: string;
  invigilatorId?: string;
}

export interface UpdateExamRequest extends Partial<CreateExamRequest> {}

export interface EnterMarksRequest {
  studentId: string;
  marksObtained: number;
  remarks?: string;
}

export interface BulkEnterMarksRequest {
  marks: EnterMarksRequest[];
}

export interface StudentMarkItem {
  studentId: string;
  studentName: string;
  studentRollNumber: string;
  marksObtained: number;
  remarks?: string;
}

export interface ReportCardItem {
  courseCode: string;
  courseName: string;
  credits: number;
  totalMarks: number;
  marksObtained: number;
  grade: Grade;
  isPassed: boolean;
}

export interface ReportCard {
  studentId: string;
  studentName: string;
  studentRollNumber: string;
  program: string;
  semester: number;
  academicYear: string;
  gpa: number;
  cgpa: number;
  totalCredits: number;
  results: ReportCardItem[];
}

export interface ExamStats {
  totalScheduled: number;
  totalCompleted: number;
  averagePassRate: number;
  averageScorePercentage: number;
}

export interface ExamsQueryParams {
  searchTerm?: string;
  departmentId?: string;
  courseId?: string;
  semester?: number;
  academicYear?: string;
  examType?: ExamType;
  status?: ExamStatus;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export const EXAM_TYPE_LABELS: Record<number, string> = {
  [ExamType.MidTerm]: 'Mid Term',
  [ExamType.FinalExam]: 'Final Exam',
  [ExamType.Quiz]: 'Quiz',
  [ExamType.Assignment]: 'Assignment',
  [ExamType.Practical]: 'Practical',
  [ExamType.Viva]: 'Viva',
  [ExamType.Supplementary]: 'Supplementary',
};

export const EXAM_STATUS_LABELS: Record<number, string> = {
  [ExamStatus.Scheduled]: 'Scheduled',
  [ExamStatus.Ongoing]: 'Ongoing',
  [ExamStatus.Completed]: 'Completed',
  [ExamStatus.Cancelled]: 'Cancelled',
  [ExamStatus.ResultsPublished]: 'Results Published',
};

export const GRADE_LABELS: Record<number, string> = {
  [Grade.APlus]: 'A+',
  [Grade.A]: 'A',
  [Grade.BPlus]: 'B+',
  [Grade.B]: 'B',
  [Grade.C]: 'C',
  [Grade.D]: 'D',
  [Grade.F]: 'F',
};

export function getExamStatusColor(status: ExamStatus): string {
  switch (status) {
    case ExamStatus.Scheduled:
      return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case ExamStatus.Ongoing:
      return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case ExamStatus.Completed:
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case ExamStatus.Cancelled:
      return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    case ExamStatus.ResultsPublished:
      return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}

export function getGradeColor(grade: Grade): string {
  switch (grade) {
    case Grade.APlus:
    case Grade.A:
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case Grade.BPlus:
    case Grade.B:
      return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case Grade.C:
      return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case Grade.D:
      return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    case Grade.F:
      return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}
