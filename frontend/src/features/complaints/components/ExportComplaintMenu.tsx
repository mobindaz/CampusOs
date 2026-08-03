import React, { useState } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { useExportComplaints } from '../hooks/useExportComplaints';
import { ComplaintsQueryParams } from '../../../types/complaint.types';
import { motion, AnimatePresence } from 'framer-motion';

interface ExportComplaintMenuProps {
  currentFilters: ComplaintsQueryParams;
}

export const ExportComplaintMenu: React.FC<ExportComplaintMenuProps> = ({ currentFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const exportComplaints = useExportComplaints();

  const handleExport = (format: 'excel' | 'pdf') => {
    exportComplaints.mutate({ params: currentFilters, format });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-[#1E293B] border border-white/10 hover:bg-white/5 text-white rounded-lg flex items-center gap-2 transition-colors text-sm font-medium"
      >
        <Download className="w-4 h-4" />
        Export
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute right-0 mt-2 w-48 bg-[#1E293B] border border-white/10 rounded-xl shadow-xl z-20 overflow-hidden"
            >
              <div className="py-1">
                <button
                  onClick={() => handleExport('excel')}
                  disabled={exportComplaints.isPending}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white flex items-center gap-3 transition-colors"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                  Excel (.xlsx)
                </button>
                <button
                  onClick={() => handleExport('pdf')}
                  disabled={exportComplaints.isPending}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white flex items-center gap-3 transition-colors"
                >
                  <FileText className="w-4 h-4 text-red-400" />
                  PDF Report
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
