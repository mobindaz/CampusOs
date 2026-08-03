import { useMutation, useQueryClient } from '@tanstack/react-query';
import { generateInvoice } from '../../../api/endpoints/fees.api';
import { GenerateInvoiceRequest } from '../../../types/fee.types';

export const useGenerateInvoice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: GenerateInvoiceRequest) => generateInvoice(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fee-invoices'] });
      queryClient.invalidateQueries({ queryKey: ['fee-stats'] });
    },
  });
};
