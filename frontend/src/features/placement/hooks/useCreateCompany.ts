import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCompany } from '../../../api/endpoints/placement.api';
import { CreateCompanyRequest } from '../../../types/placement.types';

export const useCreateCompany = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateCompanyRequest) => createCompany(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['placement-companies'] });
    }
  });
};
