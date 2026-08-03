import { useMutation } from '@tanstack/react-query';
import { busApi } from '../../../api/endpoints/bus.api';

export const useExportTransport = () => {
  return useMutation({
    mutationFn: ({ type, entity }: { type: 'excel' | 'pdf'; entity: 'routes' | 'passes' }) => 
      busApi.exportTransport(type, entity),
    onSuccess: (blob, variables) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `transport_${variables.entity}_export.${variables.type === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    },
  });
};
