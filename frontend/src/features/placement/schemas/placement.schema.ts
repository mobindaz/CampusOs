import { z } from 'zod';
import { CompanyTier, PlacementDriveStatus, ApplicationStatus } from '../../../types/placement.types';

export const companySchema = z.object({
  name: z.string().min(2, 'Company name is required'),
  logoUrl: z.string().url('Invalid URL format').optional().or(z.literal('')),
  websiteUrl: z.string().url('Invalid URL format').optional().or(z.literal('')),
  industry: z.string().min(2, 'Industry is required'),
  tier: z.nativeEnum(CompanyTier, { required_error: 'Company tier is required' }),
  contactPerson: z.string().min(2, 'Contact person name is required'),
  contactEmail: z.string().email('Invalid email address'),
  contactPhone: z.string().min(10, 'Valid phone number is required'),
  about: z.string().optional()
});

export type CompanyFormData = z.infer<typeof companySchema>;

export const driveSchema = z.object({
  companyId: z.string().min(1, 'Company is required'),
  title: z.string().min(3, 'Drive title is required'),
  jobRole: z.string().min(2, 'Job role is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  ctcLpa: z.number().min(0, 'CTC cannot be negative'),
  baseLpa: z.number().min(0).optional(),
  bonusLpa: z.number().min(0).optional(),
  minCgpa: z.number().min(0).max(10, 'CGPA must be between 0 and 10'),
  min10thPercentage: z.number().min(0).max(100).optional(),
  min12thPercentage: z.number().min(0).max(100).optional(),
  allowedBranches: z.array(z.string()).min(1, 'Select at least one branch'),
  backlogsAllowed: z.number().int().min(0, 'Backlogs cannot be negative'),
  driveDate: z.string().min(1, 'Drive date is required'),
  registrationDeadline: z.string().min(1, 'Registration deadline is required'),
  status: z.nativeEnum(PlacementDriveStatus),
  location: z.string().min(2, 'Location is required')
});

export type DriveFormData = z.infer<typeof driveSchema>;

export const applyDriveSchema = z.object({
  resumeUrl: z.string().url('A valid resume URL is required'),
  agreementAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the placement terms'
  })
});

export type ApplyDriveFormData = z.infer<typeof applyDriveSchema>;

export const updateApplicationStatusSchema = z.object({
  status: z.nativeEnum(ApplicationStatus),
  offeredCtcLpa: z.number().min(0).optional(),
  notes: z.string().optional()
});

export type UpdateApplicationStatusFormData = z.infer<typeof updateApplicationStatusSchema>;
