import { z } from 'zod';
import { Designation, EmploymentType, Qualification } from '../../../types/teacher.types';

const phoneRegex = /^[6-9]\d{9}$/;

export const teacherSchema = z.object({
  firstName: z.string().min(2, 'First name is required').max(50),
  lastName: z.string().min(2, 'Last name is required').max(50),
  middleName: z.string().max(50).optional(),
  email: z.string().email('Invalid email address'),
  phoneNumber: z.string().regex(phoneRegex, 'Invalid Indian mobile number'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.number().min(1, 'Gender is required'),
  aadhaarNumber: z.string().regex(/^\d{12}$/, 'Aadhaar must be 12 digits').optional().or(z.literal('')),
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format').optional().or(z.literal('')),
  
  designation: z.nativeEnum(Designation, { required_error: 'Designation is required' }),
  qualification: z.nativeEnum(Qualification, { required_error: 'Qualification is required' }),
  specialization: z.string().min(2, 'Specialization is required'),
  experienceYears: z.number().min(0, 'Experience cannot be negative'),
  employmentType: z.nativeEnum(EmploymentType, { required_error: 'Employment type is required' }),
  departmentId: z.string().min(1, 'Department is required'),
  joiningDate: z.string().min(1, 'Joining date is required'),
  salary: z.number().min(0).optional(),
  officeRoom: z.string().optional(),
  
  currentAddressLine1: z.string().min(5, 'Address is required'),
  currentAddressLine2: z.string().optional(),
  currentCity: z.string().min(2, 'City is required'),
  currentState: z.string().min(2, 'State is required'),
  currentPincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
  
  permanentAddressLine1: z.string().min(5, 'Permanent address is required'),
  permanentAddressLine2: z.string().optional(),
  permanentCity: z.string().min(2, 'City is required'),
  permanentState: z.string().min(2, 'State is required'),
  permanentPincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits'),
  
  emergencyContactName: z.string().min(2, 'Emergency contact name is required'),
  emergencyContactPhone: z.string().regex(phoneRegex, 'Invalid Indian mobile number'),
  emergencyContactRelation: z.string().optional(),
  
  bio: z.string().max(1000).optional(),
});

export type TeacherFormValues = z.infer<typeof teacherSchema>;
