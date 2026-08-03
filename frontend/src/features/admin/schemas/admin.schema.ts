import { z } from 'zod';

export const brandingSchema = z.object({
  collegeName: z.string().min(2, 'College Name is required'),
  tagline: z.string().optional(),
  primaryColor: z.string().regex(/^#([0-9a-fA-F]{3}){1,2}$/, 'Invalid HEX color'),
  address: z.string().min(5, 'Address is required'),
  contactEmail: z.string().email('Invalid email address'),
  contactPhone: z.string().min(7, 'Invalid phone number')
});

export const securitySchema = z.object({
  minPasswordLength: z.number().min(8, 'Minimum 8 characters').max(32, 'Maximum 32 characters'),
  maxFailedLogins: z.number().min(3, 'Minimum 3').max(10, 'Maximum 10'),
  sessionTimeoutMinutes: z.number().min(5, 'Minimum 5 minutes').max(1440, 'Maximum 24 hours'),
  require2FA: z.boolean()
});

export const integrationSchema = z.object({
  smtpHost: z.string().min(1, 'SMTP Host is required'),
  smtpPort: z.number().min(1, 'SMTP Port is required'),
  paymentGatewayKey: z.string().optional(),
  smsGatewayApiUrl: z.string().optional()
});

export const lockUserSchema = z.object({
  reason: z.string().min(5, 'Please provide a valid reason (min 5 characters)')
});

export const resetPasswordSchema = z.object({
  newPassword: z.string().min(8, 'Minimum 8 characters').optional() // Optional if auto-generated
});

export type BrandingFormData = z.infer<typeof brandingSchema>;
export type SecurityFormData = z.infer<typeof securitySchema>;
export type IntegrationFormData = z.infer<typeof integrationSchema>;
export type LockUserFormData = z.infer<typeof lockUserSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
