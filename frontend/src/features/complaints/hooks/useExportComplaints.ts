import { useMutation } from '@tanstack/react-query';
import { complaintsApi } from '../../../api/endpoints/complaints.api';
import { ComplaintsQueryParams } from '../../../types/complaint.types';

export const useExportComplaints = () => {
  return useMutation({
    mutationFn: ({ params, format }: { params: ComplaintsQueryParams; format: 'excel' | 'pdf' }) => 
      complaintsApi.exportComplaints({ ...params, format }),
    onSuccess: (blob, variables) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `complaints_export.${variables.format === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    }
  });
};
