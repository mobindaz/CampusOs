import { z } from 'zod';
import { TimePeriod } from '../../../types/reports.types';

export const analyticsSearchSchema = z.object({
  departmentId: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  timePeriod: z.nativeEnum(TimePeriod).optional(),
  role: z.string().optional(),
});

export type AnalyticsSearchFormValues = z.infer<typeof analyticsSearchSchema>;
