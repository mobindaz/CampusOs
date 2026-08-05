import { z } from 'zod';
import { ExamType } from '../../../types/exam.types';

export const baseExamObject = z.object({
  title: z.string().min(3, 'Title is required and must be at least 3 characters'),
  type: z.nativeEnum(ExamType, { required_error: 'Exam Type is required' }),
  courseId: z.string().min(1, 'Course is required'),
  departmentId: z.string().min(1, 'Department is required'),
  date: z.string().min(1, 'Date is required'),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  venue: z.string().min(1, 'Venue is required'),
  totalMarks: z.number().min(1, 'Total marks must be greater than 0'),
  passingMarks: z.number().min(0, 'Passing marks cannot be negative'),
  semester: z.number().min(1).max(8),
  academicYear: z.string().min(4, 'Academic year is required'),
  instructions: z.string().optional(),
  invigilatorId: z.string().optional(),
});

export const createExamSchema = baseExamObject.refine(data => {
  return data.passingMarks <= data.totalMarks;
}, {
  message: "Passing marks cannot be greater than total marks",
  path: ["passingMarks"]
});

export type CreateExamFormValues = z.infer<typeof createExamSchema>;

export const updateExamSchema = baseExamObject.partial();
export type UpdateExamFormValues = z.infer<typeof updateExamSchema>;

export const enterMarkSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required'),
  marksObtained: z.number().min(0, 'Marks cannot be negative'),
  remarks: z.string().optional(),
});

export const bulkEnterMarksSchema = z.object({
  marks: z.array(enterMarkSchema)
});

export type BulkEnterMarksFormValues = z.infer<typeof bulkEnterMarksSchema>;
