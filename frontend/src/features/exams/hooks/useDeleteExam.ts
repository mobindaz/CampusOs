import { useMutation, useQueryClient } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';

export const useDeleteExam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => examsApi.deleteExam(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exams'] });
      queryClient.invalidateQueries({ queryKey: ['examStats'] });
    },
  });
};
