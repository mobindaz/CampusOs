import React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { useExportExams } from '../hooks/useExportExams';
import { ExamsQueryParams } from '../../../types/exam.types';

interface ExportExamMenuProps {
  filters: ExamsQueryParams;
}

export const ExportExamMenu: React.FC<ExportExamMenuProps> = ({ filters }) => {
  const { exportExams, isExporting } = useExportExams();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          disabled={isExporting}
          className="flex items-center px-4 py-2 bg-slate-800 border border-slate-700 text-slate-200 rounded-lg hover:bg-slate-700 transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4 mr-2" />
          {isExporting ? 'Exporting...' : 'Export'}
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="min-w-[150px] bg-[#1E293B] border border-slate-700 rounded-lg shadow-xl py-1 z-50"
          sideOffset={5}
          align="end"
        >
          <DropdownMenu.Item
            className="flex items-center px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer outline-none"
            onClick={() => exportExams({ ...filters, format: 'excel' })}
          >
            <FileSpreadsheet className="w-4 h-4 mr-2 text-emerald-400" />
            Export as Excel
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="flex items-center px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer outline-none"
            onClick={() => exportExams({ ...filters, format: 'pdf' })}
          >
            <FileText className="w-4 h-4 mr-2 text-rose-400" />
            Export as PDF
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
