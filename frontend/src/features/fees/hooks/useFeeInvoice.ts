import { useQuery } from '@tanstack/react-query';
import { getInvoiceById } from '../../../api/endpoints/fees.api';

export const useFeeInvoice = (id: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['fee-invoice', id],
    queryFn: () => getInvoiceById(id),
    enabled: enabled && !!id,
  });
};
