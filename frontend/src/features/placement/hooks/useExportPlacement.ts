import { useMutation } from '@tanstack/react-query';
import { exportPlacement } from '../../../api/endpoints/placement.api';

export const useExportPlacement = () => {
  return useMutation({
    mutationFn: ({ params, format }: { params: any; format: 'excel' | 'pdf' }) => exportPlacement(params, format),
    onSuccess: (data, variables) => {
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `placement-export-${new Date().getTime()}.${variables.format === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    }
  });
};
