import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';
import { useExportBooks } from '../hooks/useExportBooks';

export const ExportLibraryMenu: React.FC = () => {
  const { mutate: exportData, isPending } = useExportBooks();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setOpen(!open)}
        disabled={isPending} 
        className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700 text-sm font-medium disabled:opacity-50"
      >
        <Download className="w-4 h-4" />
        <span>Export</span>
      </button>

      {open && (
        <div 
          onClick={() => setOpen(false)}
          className="absolute right-0 mt-2 bg-[#1E293B] border border-slate-700 rounded-md shadow-xl py-1 min-w-[140px] z-50 text-left"
        >
          <button
            className="w-full px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2"
            onClick={() => exportData({ format: 'excel' })}
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Export Excel
          </button>
          <button
            className="w-full px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-2"
            onClick={() => exportData({ format: 'pdf' })}
          >
            <FileText className="w-4 h-4 text-rose-400" /> Export PDF
          </button>
        </div>
      )}
    </div>
  );
};
