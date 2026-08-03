import { useQuery } from '@tanstack/react-query';
import { attendanceApi } from '../../../api/endpoints/attendance.api';

export const useStudentAttendanceSummary = (studentId: string, courseId?: string) => {
  return useQuery({
    queryKey: ['attendance', 'summary', studentId, courseId],
    queryFn: () => attendanceApi.getStudentSummary(studentId, courseId),
    enabled: !!studentId,
  });
};
