import React, { useState } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { useExportAttendance } from '../hooks/useExportAttendance';
import { AttendanceQueryParams } from '../../../types/attendance.types';

interface ExportAttendanceMenuProps {
  params: AttendanceQueryParams;
}

export const ExportAttendanceMenu: React.FC<ExportAttendanceMenuProps> = ({ params }) => {
  const [isOpen, setIsOpen] = useState(false);
  const exportMutation = useExportAttendance();

  const handleExport = (format: 'excel' | 'pdf') => {
    exportMutation.mutate({ ...params, exportFormat: format } as any);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
      >
        <Download size={18} />
        <span>Export</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-[#1E293B] rounded-xl shadow-xl border border-slate-700 overflow-hidden z-50">
          <button
            onClick={() => handleExport('excel')}
            className="flex items-center w-full px-4 py-3 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            <FileSpreadsheet size={16} className="mr-3 text-emerald-500" />
            Export as Excel
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="flex items-center w-full px-4 py-3 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            <FileText size={16} className="mr-3 text-rose-500" />
            Export as PDF
          </button>
        </div>
      )}
    </div>
  );
};
