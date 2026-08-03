import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createStructure } from '../../../api/endpoints/fees.api';
import { CreateFeeStructureRequest } from '../../../types/fee.types';

export const useCreateFeeStructure = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateFeeStructureRequest) => createStructure(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fee-structures'] });
    },
  });
};
