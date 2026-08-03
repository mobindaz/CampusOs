import { useQuery } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';

export const useExamResults = (
  examId: string,
  params?: { pageNumber?: number; pageSize?: number }
) => {
  return useQuery({
    queryKey: ['examResults', examId, params],
    queryFn: () => examsApi.getExamResults(examId, params),
    enabled: !!examId,
  });
};
