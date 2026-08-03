import { useQuery } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';

export const useStudentReportCard = (studentId: string, academicYear?: string) => {
  return useQuery({
    queryKey: ['reportCard', studentId, academicYear],
    queryFn: () => examsApi.getStudentReportCard(studentId, academicYear),
    enabled: !!studentId,
  });
};
