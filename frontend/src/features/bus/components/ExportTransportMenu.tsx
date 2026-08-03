import React, { useState, useRef, useEffect } from 'react';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';
import { useExportTransport } from '../hooks/useExportTransport';

export const ExportTransportMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const exportMutation = useExportTransport();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExport = (type: 'excel' | 'pdf', entity: 'routes' | 'passes') => {
    exportMutation.mutate({ type, entity });
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-slate-700 hover:bg-slate-800 text-slate-200 rounded-lg transition-colors"
      >
        <Download className="w-4 h-4" />
        <span className="hidden sm:inline">Export</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden">
          <div className="py-1">
            <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase">Routes</div>
            <button
              onClick={() => handleExport('excel', 'routes')}
              className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-indigo-400 flex items-center gap-2 transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-500" /> Excel (.xlsx)
            </button>
            <button
              onClick={() => handleExport('pdf', 'routes')}
              className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-indigo-400 flex items-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4 text-red-500" /> PDF (.pdf)
            </button>
            
            <div className="h-px bg-slate-700 my-1"></div>
            
            <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase">Passes</div>
            <button
              onClick={() => handleExport('excel', 'passes')}
              className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-indigo-400 flex items-center gap-2 transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-500" /> Excel (.xlsx)
            </button>
            <button
              onClick={() => handleExport('pdf', 'passes')}
              className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-indigo-400 flex items-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4 text-red-500" /> PDF (.pdf)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
