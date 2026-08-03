import React, { useState, useRef, useEffect } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExportDepartments } from '../hooks/useExportDepartments';
import { DepartmentsQueryParams } from '../../../types/department.types';

interface ExportDepartmentMenuProps {
  currentParams: DepartmentsQueryParams;
}

export const ExportDepartmentMenu: React.FC<ExportDepartmentMenuProps> = ({ currentParams }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { exportData, isExporting } = useExportDepartments();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExport = async (format: 'excel' | 'pdf') => {
    setIsOpen(false);
    await exportData(currentParams, format);
  };

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isExporting}
        className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 bg-[#1E293B] border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50"
      >
        <Download className="w-4 h-4" />
        {isExporting ? 'Exporting...' : 'Export'}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-10 w-48 mt-2 origin-top-right bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden"
          >
            <div className="py-1">
              <button
                onClick={() => handleExport('excel')}
                className="group flex items-center w-full px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4 mr-3 text-green-500" />
                Export as Excel
              </button>
              <button
                onClick={() => handleExport('pdf')}
                className="group flex items-center w-full px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <FileText className="w-4 h-4 mr-3 text-red-500" />
                Export as PDF
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
