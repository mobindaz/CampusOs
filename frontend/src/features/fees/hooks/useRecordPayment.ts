import { useMutation, useQueryClient } from '@tanstack/react-query';
import { recordPayment } from '../../../api/endpoints/fees.api';
import { RecordPaymentRequest } from '../../../types/fee.types';

export const useRecordPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RecordPaymentRequest) => recordPayment(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['fee-invoices'] });
      queryClient.invalidateQueries({ queryKey: ['fee-invoice', variables.invoiceId] });
      queryClient.invalidateQueries({ queryKey: ['fee-stats'] });
    },
  });
};
