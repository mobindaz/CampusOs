import { useMutation, useQueryClient } from '@tanstack/react-query';
import { examsApi } from '../../../api/endpoints/exams.api';
import { BulkEnterMarksRequest } from '../../../types/exam.types';

export const useBulkEnterMarks = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ examId, data }: { examId: string; data: BulkEnterMarksRequest }) =>
      examsApi.bulkEnterMarks(examId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['examResults', variables.examId] });
      queryClient.invalidateQueries({ queryKey: ['exam', variables.examId] });
    },
  });
};
