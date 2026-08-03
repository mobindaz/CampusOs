import { useMutation } from '@tanstack/react-query';
import { reportsApi } from '../../../api/endpoints/reports.api';
import { AnalyticsSearchParams } from '../../../types/reports.types';

export const useExportAnalyticsReport = () => {
  return useMutation({
    mutationFn: (params: AnalyticsSearchParams & { format: 'pdf' | 'excel'; type: string }) => 
      reportsApi.exportReport(params),
    onSuccess: (data, variables) => {
      const url = window.URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report-${variables.type}.${variables.format === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    },
  });
};
