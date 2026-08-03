import React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';
import { useExportBooks } from '../hooks/useExportBooks';

export const ExportLibraryMenu: React.FC = () => {
  const { mutate: exportData, isPending } = useExportBooks();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button disabled={isPending} className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700 disabled:opacity-50">
          <Download className="w-4 h-4" />
          <span>Export</span>
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="bg-[#1E293B] border border-slate-700 rounded-md shadow-xl py-1 min-w-[140px] z-50">
          <DropdownMenu.Item
            className="px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer flex items-center gap-2 outline-none"
            onClick={() => exportData({ format: 'excel' })}
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Export Excel
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className="px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer flex items-center gap-2 outline-none"
            onClick={() => exportData({ format: 'pdf' })}
          >
            <FileText className="w-4 h-4 text-rose-400" /> Export PDF
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
