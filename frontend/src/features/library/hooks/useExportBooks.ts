import { useMutation } from '@tanstack/react-query';
import { exportBooks } from '../../../api/endpoints/library.api';
import { BooksQueryParams } from '../../../types/library.types';

export const useExportBooks = () => {
  return useMutation({
    mutationFn: (params: BooksQueryParams & { format: 'excel' | 'pdf' }) => exportBooks(params),
    onSuccess: (data, variables) => {
      const url = window.URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `books_export.${variables.format === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    }
  });
};
