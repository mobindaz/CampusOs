import { useQuery } from '@tanstack/react-query';
import { getInvoices } from '../../../api/endpoints/fees.api';
import { FeeInvoicesQueryParams } from '../../../types/fee.types';

export const useFeeInvoices = (params: FeeInvoicesQueryParams) => {
  return useQuery({
    queryKey: ['fee-invoices', params],
    queryFn: () => getInvoices(params),
  });
};
