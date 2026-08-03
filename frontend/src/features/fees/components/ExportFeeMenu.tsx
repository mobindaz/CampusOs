import React, { useState } from 'react';
import { Download, FileSpreadsheet, FileText, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useExportFees } from '../hooks/useExportFees';
import { FeeInvoicesQueryParams } from '../../../types/fee.types';

interface ExportFeeMenuProps {
  queryParams: FeeInvoicesQueryParams;
}

export const ExportFeeMenu: React.FC<ExportFeeMenuProps> = ({ queryParams }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { exportData, isExporting } = useExportFees();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isExporting}
        className="flex items-center space-x-2 px-4 py-2 bg-[#1E293B] border border-slate-700 hover:bg-slate-800 text-slate-200 text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
      >
        <Download className="w-4 h-4" />
        <span>{isExporting ? 'Exporting...' : 'Export'}</span>
        <ChevronDown className="w-4 h-4 text-slate-400" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute right-0 mt-2 w-48 bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden"
            >
              <button
                onClick={() => {
                  exportData(queryParams, 'excel');
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 w-full px-4 py-3 text-sm text-slate-200 hover:bg-slate-800 transition-colors text-left"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <span>Export as Excel</span>
              </button>
              <button
                onClick={() => {
                  exportData(queryParams, 'pdf');
                  setIsOpen(false);
                }}
                className="flex items-center space-x-3 w-full px-4 py-3 text-sm text-slate-200 hover:bg-slate-800 transition-colors text-left"
              >
                <FileText className="w-4 h-4 text-red-400" />
                <span>Export as PDF</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
