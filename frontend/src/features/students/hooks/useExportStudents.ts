import { useState } from 'react';
import { studentsApi } from '../../../api/endpoints/students.api';
import { StudentsQueryParams } from '../../../types/student.types';
import { format } from 'date-fns';
import { toast } from 'sonner';

export function useExportStudents() {
  const [isExporting, setIsExporting] = useState(false);
  
  const exportStudents = async (params: StudentsQueryParams & { format: 'excel' | 'pdf' }) => {
    setIsExporting(true);
    try {
      const blob = await studentsApi.exportStudents(params);
      const ext = params.format === 'excel' ? 'xlsx' : 'pdf';
      const filename = `Students_Export_${format(new Date(), 'yyyyMMdd_HHmmss')}.${ext}`;
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      
      toast.success(`Exported as ${ext.toUpperCase()}`);
    } catch (e) {
      toast.error('Export failed');
    } finally {
      setIsExporting(false);
    }
  };
  
  return { exportStudents, isExporting };
}
