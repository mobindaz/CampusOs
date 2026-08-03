import React, { useState } from 'react';
import { Download, FileSpreadsheet, FileIcon } from 'lucide-react';
import { useExportPlacement } from '../hooks/useExportPlacement';

export const ExportPlacementMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const exportMutation = useExportPlacement();

  const handleExport = (format: 'excel' | 'pdf') => {
    exportMutation.mutate({ params: {}, format });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-slate-700 hover:border-slate-600 text-white rounded-lg transition-colors"
      >
        <Download className="w-4 h-4" />
        <span className="text-sm font-medium">Export</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-[#1E293B] border border-slate-700 rounded-xl shadow-xl overflow-hidden z-20">
          <button
            onClick={() => handleExport('excel')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            Export to Excel
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border-t border-slate-800"
          >
            <FileIcon className="w-4 h-4 text-red-400" />
            Export to PDF
          </button>
        </div>
      )}
    </div>
  );
};
