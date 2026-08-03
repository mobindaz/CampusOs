import { useState } from 'react';
import { examsApi } from '../../../api/endpoints/exams.api';
import { ExamsQueryParams } from '../../../types/exam.types';

export const useExportExams = () => {
  const [isExporting, setIsExporting] = useState(false);

  const exportExams = async (params: ExamsQueryParams & { format: 'excel' | 'pdf' }) => {
    try {
      setIsExporting(true);
      const blob = await examsApi.exportExams(params);
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `exams_export_${new Date().toISOString().split('T')[0]}.${
        params.format === 'excel' ? 'xlsx' : 'pdf'
      }`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Export failed:', error);
      throw error;
    } finally {
      setIsExporting(false);
    }
  };

  return { exportExams, isExporting };
};
