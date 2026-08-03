import { z } from 'zod';
import { Gender, BloodGroup, StudentStatus, AdmissionType, Category } from '../../../types/student.types';

export const createStudentSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string().regex(/^[6-9]\d{9}$/, 'Invalid Indian mobile number'),
  dateOfBirth: z.string().refine((date) => {
    const age = new Date().getFullYear() - new Date(date).getFullYear();
    return age >= 15;
  }, 'Student must be at least 15 years old'),
  
  gender: z.nativeEnum(Gender),
  bloodGroup: z.nativeEnum(BloodGroup),
  category: z.nativeEnum(Category),
  religion: z.string().optional(),
  
  aadhaarNumber: z.string().regex(/^\d{12}$/, 'Must be 12 digits').optional().or(z.literal('')),
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format').optional().or(z.literal('')),
  
  departmentId: z.string().min(1, 'Department is required'),
  programName: z.string().min(2, 'Program name is required'),
  admissionDate: z.string().min(1, 'Admission date is required'),
  admissionType: z.nativeEnum(AdmissionType),
  academicYear: z.string().regex(/^\d{4}-\d{2}$/, 'Format must be YYYY-YY (e.g., 2023-24)'),
  semester: z.number().min(1).max(8),
  section: z.string().optional(),
  rollNumber: z.string().optional(),
  
  currentAddress: z.string().min(5, 'Address is required'),
  currentCity: z.string().min(2, 'City is required'),
  currentState: z.string().min(2, 'State is required'),
  currentPincode: z.string().regex(/^\d{6}$/, 'Must be 6 digits'),
  
  permanentAddress: z.string().min(5, 'Address is required'),
  permanentCity: z.string().min(2, 'City is required'),
  permanentState: z.string().min(2, 'State is required'),
  permanentPincode: z.string().regex(/^\d{6}$/, 'Must be 6 digits'),
  
  fatherName: z.string().min(2, 'Father name is required'),
  fatherPhone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
  fatherOccupation: z.string().optional(),
  
  motherName: z.string().min(2, 'Mother name is required'),
  motherPhone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
  motherOccupation: z.string().optional(),
  
  localGuardianName: z.string().optional(),
  localGuardianPhone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number').optional().or(z.literal('')),
  
  isHostelResident: z.boolean().default(false),
  isTransportUser: z.boolean().default(false),
  hasScholarship: z.boolean().default(false),
});

export const updateStudentSchema = createStudentSchema.partial();

export const updateStatusSchema = z.object({
  status: z.nativeEnum(StudentStatus),
});

export type CreateStudentFormValues = z.infer<typeof createStudentSchema>;
export type UpdateStudentFormValues = z.infer<typeof updateStudentSchema>;
