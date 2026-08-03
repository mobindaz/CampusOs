import { useCallback, useState } from 'react';
import { exportFees } from '../../../api/endpoints/fees.api';
import { FeeInvoicesQueryParams } from '../../../types/fee.types';

export const useExportFees = () => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = useCallback(async (params: FeeInvoicesQueryParams, format: 'excel' | 'pdf') => {
    try {
      setIsExporting(true);
      const blob = await exportFees(params, format);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `fees-export-${new Date().toISOString().split('T')[0]}.${format === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export fees', error);
    } finally {
      setIsExporting(false);
    }
  }, []);

  return { exportData: handleExport, isExporting };
};
