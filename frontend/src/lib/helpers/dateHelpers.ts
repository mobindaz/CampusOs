import { format, differenceInYears, isBefore } from 'date-fns';

export function formatDate(date: string | Date): string {
  if (!date) return '';
  return format(new Date(date), 'dd MMM yyyy');
}

export function formatDateShort(date: string | Date): string {
  if (!date) return '';
  return format(new Date(date), 'dd/MM/yyyy');
}

export function calculateAge(dob: string | Date): number {
  if (!dob) return 0;
  return differenceInYears(new Date(), new Date(dob));
}

export function isDateInPast(date: string | Date): boolean {
  if (!date) return false;
  return isBefore(new Date(date), new Date());
}
