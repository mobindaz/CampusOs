import { z } from 'zod';
import { AttendanceStatus, AttendanceType } from '../../../types/attendance.types';

export const markAttendanceSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required'),
  date: z.string().min(1, 'Date is required'),
  status: z.nativeEnum(AttendanceStatus, { errorMap: () => ({ message: 'Invalid status' }) }),
  type: z.nativeEnum(AttendanceType, { errorMap: () => ({ message: 'Invalid type' }) }),
  courseId: z.string().optional(),
  section: z.string().optional(),
  remarks: z.string().max(255, 'Remarks too long').optional(),
});

export const studentAttendanceItemSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required'),
  status: z.nativeEnum(AttendanceStatus, { errorMap: () => ({ message: 'Invalid status' }) }),
  remarks: z.string().max(255).optional(),
});

export const bulkMarkAttendanceSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  type: z.nativeEnum(AttendanceType, { errorMap: () => ({ message: 'Invalid type' }) }),
  courseId: z.string().min(1, 'Course ID is required'),
  section: z.string().optional(),
  departmentId: z.string().optional(),
  academicYear: z.string().optional(),
  attendances: z.array(studentAttendanceItemSchema).min(1, 'At least one attendance record is required'),
});

export type MarkAttendanceFormValues = z.infer<typeof markAttendanceSchema>;
export type BulkMarkAttendanceFormValues = z.infer<typeof bulkMarkAttendanceSchema>;
