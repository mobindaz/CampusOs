import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, ChevronDown } from 'lucide-react';
import { useExportAnalyticsReport } from '../hooks/useExportAnalyticsReport';

export const ExportReportMenu: React.FC<{ currentFilters: any }> = ({ currentFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const exportMutation = useExportAnalyticsReport();

  const handleExport = (format: 'pdf' | 'excel', type: string) => {
    exportMutation.mutate({ ...currentFilters, format, type });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
      >
        <Download className="w-4 h-4" />
        Export Report
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-[#1E293B] border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden max-h-96 overflow-y-auto">
          <div className="p-2 space-y-1">
            <p className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Report Dimensions</p>
            {[
              { id: 'college', name: 'College / Campus Report' },
              { id: 'department', name: 'Department Report' },
              { id: 'course', name: 'Course / Program Report' },
              { id: 'semester', name: 'Semester Report' },
              { id: 'section', name: 'Section Report' },
              { id: 'faculty', name: 'Faculty Workload Report' },
              { id: 'student', name: 'Student Profile & Performance' },
              { id: 'attendance', name: 'Attendance Register Report' },
              { id: 'fees', name: 'Fees & Dues Collection' },
              { id: 'library', name: 'Library Catalog & Fines' },
              { id: 'placement', name: 'Placement Drive Report' },
            ].map((rep) => (
              <div key={rep.id} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <p className="text-xs font-semibold text-white mb-1">{rep.name}</p>
                <div className="flex gap-2 text-[11px]">
                  <button onClick={() => handleExport('pdf', rep.id)} className="flex items-center gap-1 text-rose-400 hover:text-rose-300 font-medium">
                    <FileText className="w-3 h-3" /> PDF
                  </button>
                  <span className="text-slate-600">|</span>
                  <button onClick={() => handleExport('excel', rep.id)} className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium">
                    <FileSpreadsheet className="w-3 h-3" /> Excel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
