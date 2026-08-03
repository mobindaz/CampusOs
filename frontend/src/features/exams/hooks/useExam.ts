import { useQuery } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';

export const useExam = (id: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['exam', id],
    queryFn: () => examsApi.getExamById(id),
    enabled: enabled && !!id,
  });
};
