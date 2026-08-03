import { useMutation, useQueryClient } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';
import { AddCommentRequest } from '../../../types/complaint.types';

export const useAddComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: AddCommentRequest }) => 
      complaintsApi.addComment(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['complaints', variables.id] });
    }
  });
};
