import React, { useState, useRef, useEffect } from 'react';
import { Download, FileSpreadsheet, FileText, ChevronDown } from 'lucide-react';
import { useExportMarketplace } from '../hooks/useExportMarketplace';
import { MarketplaceItemsQueryParams } from '../../../types/marketplace.types';
import { cn } from '../../../lib/cn';
import { motion, AnimatePresence } from 'framer-motion';

interface ExportMarketplaceMenuProps {
  currentFilters: MarketplaceItemsQueryParams;
}

export const ExportMarketplaceMenu: React.FC<ExportMarketplaceMenuProps> = ({ currentFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { exportData, isExporting } = useExportMarketplace();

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
    exportData(currentFilters, format);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isExporting}
        className="flex items-center px-4 py-2 bg-slate-800 text-slate-200 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors disabled:opacity-50"
      >
        <Download size={16} className="mr-2" />
        {isExporting ? 'Exporting...' : 'Export'}
        <ChevronDown size={14} className="ml-2" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden"
          >
            <button
              onClick={() => handleExport('excel')}
              className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center transition-colors"
            >
              <FileSpreadsheet size={16} className="mr-3 text-emerald-500" />
              Export as Excel
            </button>
            <div className="h-px bg-slate-700 w-full" />
            <button
              onClick={() => handleExport('pdf')}
              className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center transition-colors"
            >
              <FileText size={16} className="mr-3 text-red-400" />
              Export as PDF
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
