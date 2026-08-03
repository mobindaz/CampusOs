import { useMutation, useQueryClient } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';
import { CreateExamRequest } from '../../../types/exam.types';

export const useCreateExam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateExamRequest) => examsApi.createExam(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exams'] });
      queryClient.invalidateQueries({ queryKey: ['examStats'] });
    },
  });
};
