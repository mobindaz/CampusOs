import React, { useState } from 'react';
import { Download, FileSpreadsheet, FileIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExportHostel } from '../hooks/useExportHostel';

export const ExportHostelMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { exportData, isExporting } = useExportHostel();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isExporting}
        className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-slate-700 rounded-lg text-sm font-medium text-white hover:bg-slate-800 transition-colors disabled:opacity-50"
      >
        <Download className="w-4 h-4" />
        {isExporting ? 'Exporting...' : 'Export'}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute right-0 mt-2 w-48 bg-[#1E293B] border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50"
          >
            <div className="py-1">
              <button
                onClick={() => {
                  exportData('excel');
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 transition-colors text-left"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                Export as Excel
              </button>
              <button
                onClick={() => {
                  exportData('pdf');
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 transition-colors text-left"
              >
                <FileIcon className="w-4 h-4 text-red-400" />
                Export as PDF
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
