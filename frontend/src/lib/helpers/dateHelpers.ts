export function formatDate(date: string | Date): string {
  if (!date) return '';
  const d = new Date(date);
  return isNaN(d.getTime()) ? String(date) : d.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateShort(date: string | Date): string {
  if (!date) return '';
  const d = new Date(date);
  return isNaN(d.getTime()) ? String(date) : d.toLocaleDateString('en-GB');
}

export function formatTime(time: string | Date): string {
  if (!time) return '';
  if (typeof time === 'string' && time.includes(':') && !time.includes('T')) {
    return time;
  }
  const d = new Date(time);
  return isNaN(d.getTime()) ? String(time) : d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function formatDateTime(date: string | Date): string {
  if (!date) return '';
  const d = new Date(date);
  return isNaN(d.getTime()) ? String(date) : `${formatDate(d)} ${formatTime(d)}`;
}

export function calculateAge(dob: string | Date): number {
  if (!dob) return 0;
  const d = new Date(dob);
  if (isNaN(d.getTime())) return 0;
  const diff = Date.now() - d.getTime();
  const ageDate = new Date(diff);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
}

export function isDateInPast(date: string | Date): boolean {
  if (!date) return false;
  const d = new Date(date);
  return isNaN(d.getTime()) ? false : d.getTime() < Date.now();
}
