import React, { useState, useRef, useEffect } from 'react';
import { Download, FileText, Table as TableIcon } from 'lucide-react';
import { useExportEvents } from '../hooks/useExportEvents';
import { EventsQueryParams } from '../../../types/event.types';

interface ExportEventMenuProps {
  currentFilters: EventsQueryParams;
}

export const ExportEventMenu: React.FC<ExportEventMenuProps> = ({ currentFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { mutate: exportEvents, isPending } = useExportEvents();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExport = (format: 'excel' | 'pdf') => {
    exportEvents({ params: currentFilters, format });
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] hover:bg-gray-800 border border-gray-700 text-gray-200 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
      >
        <Download className="w-4 h-4" />
        {isPending ? 'Exporting...' : 'Export'}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-[#1E293B] border border-gray-700 rounded-xl shadow-xl overflow-hidden z-20">
          <button
            onClick={() => handleExport('excel')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <TableIcon className="w-4 h-4 text-green-400" /> Export as Excel
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <FileText className="w-4 h-4 text-red-400" /> Export as PDF
          </button>
        </div>
      )}
    </div>
  );
};
