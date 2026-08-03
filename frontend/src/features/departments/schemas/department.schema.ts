import { z } from 'zod';
import { DepartmentStatus, DegreeLevel } from '../../../types/department.types';

export const createDepartmentSchema = z.object({
  code: z.string().min(2, 'Code must be at least 2 characters').max(20, 'Code cannot exceed 20 characters'),
  name: z.string().min(3, 'Name must be at least 3 characters').max(100, 'Name cannot exceed 100 characters'),
  description: z.string().optional(),
  status: z.nativeEnum(DepartmentStatus),
  hodName: z.string().min(2, 'HOD Name must be at least 2 characters'),
  hodEmail: z.string().email('Invalid email format'),
  hodPhone: z.string().min(5, 'Phone must be at least 5 characters'),
  building: z.string().min(2, 'Building name is required'),
  roomNumber: z.string().min(1, 'Room number is required'),
});

export const updateDepartmentSchema = createDepartmentSchema.partial();

export const createProgramSchema = z.object({
  departmentId: z.string().uuid('Valid Department ID is required'),
  code: z.string().min(2, 'Program code is required'),
  name: z.string().min(3, 'Program name is required'),
  degreeLevel: z.nativeEnum(DegreeLevel),
  durationYears: z.number().min(1, 'Duration must be at least 1 year').max(10, 'Duration cannot exceed 10 years'),
  totalSemesters: z.number().min(1, 'Total semesters must be at least 1').max(20, 'Total semesters cannot exceed 20'),
  totalCredits: z.number().min(1, 'Total credits must be at least 1').max(500, 'Total credits cannot exceed 500'),
});

export const updateProgramSchema = createProgramSchema.partial();
