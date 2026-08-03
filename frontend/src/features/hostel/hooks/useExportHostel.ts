import { useState } from 'react';
import { hostelApi } from '../../../api/endpoints/hostel.api';

export const useExportHostel = () => {
  const [isExporting, setIsExporting] = useState(false);

  const exportData = async (format: 'excel' | 'pdf') => {
    setIsExporting(true);
    try {
      const blob = await hostelApi.exportHostel(format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Hostel_Report.${format === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return { exportData, isExporting };
};
