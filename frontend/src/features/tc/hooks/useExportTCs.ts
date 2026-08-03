import { useState } from 'react';
import { tcApi } from '../../../api/endpoints/tc.api';

export const useExportTCs = () => {
  const [isExporting, setIsExporting] = useState(false);

  const exportTCs = async (format: 'excel' | 'pdf', params?: any) => {
    setIsExporting(true);
    try {
      const blob = await tcApi.exportTCs({ ...params, format });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `tc_export_${Date.now()}.${format === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed', error);
    } finally {
      setIsExporting(false);
    }
  };

  return { exportTCs, isExporting };
};
