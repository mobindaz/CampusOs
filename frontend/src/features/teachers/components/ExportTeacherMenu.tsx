import React, { useState } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { useExportTeachers } from '../hooks/useExportTeachers';
import { TeachersQueryParams } from '../../../types/teacher.types';

interface ExportTeacherMenuProps {
  currentParams: TeachersQueryParams;
}

export const ExportTeacherMenu: React.FC<ExportTeacherMenuProps> = ({ currentParams }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate: exportData, isPending } = useExportTeachers();

  const handleExport = (format: 'excel' | 'pdf') => {
    exportData({ ...currentParams, format });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg border border-slate-700 transition-colors font-medium text-sm"
      >
        <Download size={16} />
        {isPending ? 'Exporting...' : 'Export'}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-48 bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl z-20 py-1 overflow-hidden">
            <button
              onClick={() => handleExport('excel')}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors text-left"
            >
              <FileSpreadsheet size={16} className="text-emerald-400" />
              Export to Excel
            </button>
            <button
              onClick={() => handleExport('pdf')}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors text-left"
            >
              <FileText size={16} className="text-rose-400" />
              Export to PDF
            </button>
          </div>
        </>
      )}
    </div>
  );
};
