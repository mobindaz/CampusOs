import { z } from 'zod';
import { FeeType, PaymentMethod } from '../../../types/fee.types';

export const createFeeStructureSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  departmentId: z.string().min(1, 'Department is required'),
  semester: z.coerce.number().min(1, 'Semester is required').max(10, 'Invalid semester'),
  academicYear: z.string().regex(/^\d{4}-\d{4}$/, 'Must be in YYYY-YYYY format'),
  feeType: z.nativeEnum(FeeType, { errorMap: () => ({ message: 'Invalid fee type' }) }),
  amount: z.coerce.number().min(1, 'Amount must be greater than 0'),
  dueDate: z.string().min(1, 'Due date is required'),
  description: z.string().optional(),
});

export type CreateFeeStructureFormData = z.infer<typeof createFeeStructureSchema>;

export const generateInvoiceSchema = z.object({
  studentId: z.string().min(1, 'Student is required'),
  feeStructureId: z.string().min(1, 'Fee Structure is required'),
  dueDate: z.string().min(1, 'Due date is required'),
  remarks: z.string().optional(),
});

export type GenerateInvoiceFormData = z.infer<typeof generateInvoiceSchema>;

export const recordPaymentSchema = z.object({
  invoiceId: z.string().min(1, 'Invoice ID is required'),
  amount: z.coerce.number().min(1, 'Amount must be greater than 0'),
  paymentMethod: z.nativeEnum(PaymentMethod, { errorMap: () => ({ message: 'Invalid payment method' }) }),
  transactionReference: z.string().optional(),
  remarks: z.string().optional(),
});

export type RecordPaymentFormData = z.infer<typeof recordPaymentSchema>;
