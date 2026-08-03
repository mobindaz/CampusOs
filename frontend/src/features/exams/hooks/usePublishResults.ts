import { useMutation, useQueryClient } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';

export const usePublishResults = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (examId: string) => examsApi.publishResults(examId),
    onSuccess: (_, examId) => {
      queryClient.invalidateQueries({ queryKey: ['exam', examId] });
      queryClient.invalidateQueries({ queryKey: ['exams'] });
    },
  });
};
