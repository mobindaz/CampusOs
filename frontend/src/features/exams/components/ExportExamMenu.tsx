import React, { useState } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { useExportExams } from '../hooks/useExportExams';
import { ExamsQueryParams } from '../../../types/exam.types';

interface ExportExamMenuProps {
  filters: ExamsQueryParams;
}

export const ExportExamMenu: React.FC<ExportExamMenuProps> = ({ filters }) => {
  const { exportExams, isExporting } = useExportExams();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        disabled={isExporting}
        className="flex items-center px-4 py-2 bg-slate-800 border border-slate-700 text-slate-200 rounded-lg hover:bg-slate-700 transition-colors disabled:opacity-50 text-sm font-medium"
      >
        <Download className="w-4 h-4 mr-2" />
        {isExporting ? 'Exporting...' : 'Export'}
      </button>

      {open && (
        <div 
          onClick={() => setOpen(false)}
          className="absolute right-0 mt-2 min-w-[160px] bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl py-1 z-50 text-left"
        >
          <button
            className="w-full flex items-center px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white"
            onClick={() => exportExams({ ...filters, format: 'excel' })}
          >
            <FileSpreadsheet className="w-4 h-4 mr-2 text-emerald-400" />
            Export as Excel
          </button>
          <button
            className="w-full flex items-center px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white"
            onClick={() => exportExams({ ...filters, format: 'pdf' })}
          >
            <FileText className="w-4 h-4 mr-2 text-rose-400" />
            Export as PDF
          </button>
        </div>
      )}
    </div>
  );
};
