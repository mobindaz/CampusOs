import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, ChevronDown } from 'lucide-react';
import { useExportAnalyticsReport } from '../hooks/useExportAnalyticsReport';

export const ExportReportMenu: React.FC<{ currentFilters: any }> = ({ currentFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const exportMutation = useExportAnalyticsReport();

  const handleExport = (format: 'pdf' | 'excel', type: string) => {
    exportMutation.mutate({ ...currentFilters, format, type });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
      >
        <Download className="w-4 h-4" />
        Export Report
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-[#1E293B] border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden">
          <div className="p-2">
            <p className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Executive Summary</p>
            <button onClick={() => handleExport('pdf', 'executive')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-white hover:bg-slate-800 rounded-lg transition-colors text-left">
              <FileText className="w-4 h-4 text-rose-400" />
              PDF Report
            </button>
            <div className="my-1 border-t border-slate-700" />
            <p className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Detailed Data</p>
            <button onClick={() => handleExport('excel', 'full')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-white hover:bg-slate-800 rounded-lg transition-colors text-left">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              Complete Excel Export
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
