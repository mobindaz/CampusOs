import { useState } from 'react';
import { studentsApi } from '../../../api/endpoints/students.api';
import { StudentsQueryParams } from '../../../types/student.types';
import { toast } from 'sonner';

export function useExportStudents() {
  const [isExporting, setIsExporting] = useState(false);
  
  const exportStudents = async (params: StudentsQueryParams & { format: 'excel' | 'pdf' }) => {
    setIsExporting(true);
    try {
      const blob = await studentsApi.exportStudents(params);
      const ext = params.format === 'excel' ? 'xlsx' : 'pdf';
      const dateStr = new Date().toISOString().slice(0, 10);
      const filename = `Students_Export_${dateStr}.${ext}`;
      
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
