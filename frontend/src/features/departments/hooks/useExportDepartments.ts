import { useState } from 'react';
import { departmentsApi } from '../../../api/endpoints/departments.api';
import { DepartmentsQueryParams } from '../../../types/department.types';

export function useExportDepartments() {
  const [isExporting, setIsExporting] = useState(false);

  const exportData = async (params: DepartmentsQueryParams, format: 'excel' | 'pdf') => {
    setIsExporting(true);
    try {
      const blob = await departmentsApi.exportDepartments(params, format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Departments_Export.${format === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Error exporting departments as ${format}:`, error);
    } finally {
      setIsExporting(false);
    }
  };

  return { exportData, isExporting };
}
