import { useMutation } from '@tanstack/react-query';
import { teachersApi } from '../../../api/endpoints/teachers.api';
import { TeachersQueryParams } from '../../../types/teacher.types';

export const useExportTeachers = () => {
  return useMutation({
    mutationFn: (params: TeachersQueryParams & { format: 'excel' | 'pdf' }) => 
      teachersApi.exportTeachers(params),
    onSuccess: (blob, variables) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `teachers_export_${new Date().getTime()}.${variables.format === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    },
  });
};
