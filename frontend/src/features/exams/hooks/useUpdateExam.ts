import { useMutation, useQueryClient } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';
import { UpdateExamRequest } from '../../../types/exam.types';

export const useUpdateExam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateExamRequest }) =>
      examsApi.updateExam(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['exams'] });
      queryClient.invalidateQueries({ queryKey: ['exam', variables.id] });
    },
  });
};
