import { useQuery } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';

export const useExamStats = (params?: { semester?: number; academicYear?: string }) => {
  return useQuery({
    queryKey: ['examStats', params],
    queryFn: () => examsApi.getStats(params),
  });
};
