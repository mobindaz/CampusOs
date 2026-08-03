import { useQuery } from '@tanstack/react-query';
import { getStudentFeeSummary } from '../../../api/endpoints/fees.api';

export const useStudentFeeSummary = (studentId: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['student-fee-summary', studentId],
    queryFn: () => getStudentFeeSummary(studentId),
    enabled: enabled && !!studentId,
  });
};
