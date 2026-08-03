import React from 'react';
import { Download, FileSpreadsheet, FileText, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
// @ts-ignore
import { Button } from '../../../components/ui/Button/Button';

interface ExportMenuProps {
  onExport: (format: 'excel' | 'pdf') => void;
  isExporting: boolean;
  filterCount: number;
}

export function ExportMenu({ onExport, isExporting, filterCount }: ExportMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <Button 
        variant="secondary" 
        onClick={() => setIsOpen(!isOpen)}
        disabled={isExporting}
        className="flex items-center gap-2"
      >
        <Download className="w-4 h-4" />
        {isExporting ? `Exporting ${filterCount}...` : 'Export'}
        <ChevronDown className="w-3 h-3 ml-1" />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-48 bg-[#1E293B] border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden"
            >
              <div className="py-1">
                <button
                  onClick={() => { onExport('excel'); setIsOpen(false); }}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  <FileSpreadsheet className="w-4 h-4 mr-3 text-emerald-500" />
                  Export as Excel
                </button>
                <button
                  onClick={() => { onExport('pdf'); setIsOpen(false); }}
                  className="flex items-center w-full px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  <FileText className="w-4 h-4 mr-3 text-red-500" />
                  Export as PDF
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
