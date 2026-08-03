import { useQuery } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';
import { ExamsQueryParams } from '../../../types/exam.types';

export const useExams = (params?: ExamsQueryParams) => {
  return useQuery({
    queryKey: ['exams', params],
    queryFn: () => examsApi.getExams(params),
    placeholderData: (previousData) => previousData,
  });
};
