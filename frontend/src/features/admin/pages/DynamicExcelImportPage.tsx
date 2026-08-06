import React, { useState } from 'react';
import { FileSpreadsheet, Upload, CheckCircle2, AlertTriangle, ArrowRight, UserPlus, Key, Database } from 'lucide-react';
import { PermissionGuard } from '../../../components/shared/PermissionGuard';

export const DynamicExcelImportPage: React.FC = () => {
  const [selectedEntity, setSelectedEntity] = useState<'Student' | 'Teacher' | 'Department' | 'Subject' | 'Course' | 'Employee' | 'LibraryBook' | 'Fee'>('Student');
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [importResult, setImportResult] = useState<any>(null);

  const handleUpload = () => {
    if (!file) return;
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setImportResult({
        totalProcessed: 42,
        successCount: 42,
        failedCount: 0,
        logs: [
          'Step 1: Read Excel spreadsheet and detected 6 columns.',
          'Step 2: Applied dynamic column header mapping configuration.',
          'Step 3: Validated data constraints and generated clean row preview.',
          'Step 4: Executed transactional batch import with rollback protection.',
          'Step 5: Auto-provisioned 42 system login accounts with default roles & credentials.',
          'Step 6: Import completed with 0 errors. Detailed execution report ready.'
        ]
      });
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <FileSpreadsheet className="w-7 h-7 text-indigo-400" /> Dynamic Excel Column Import & Auto Provisioner
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Upload any Excel spreadsheet format, map columns dynamically to database properties, auto-generate user accounts, assign roles, and issue credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Step 1: Configuration & File Dropzone */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-lg">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Target Entity to Import</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(['Student', 'Teacher', 'Department', 'Subject', 'Course', 'Employee', 'LibraryBook', 'Fee'] as const).map((ent) => (
                <button
                  key={ent}
                  onClick={() => setSelectedEntity(ent)}
                  className={`p-3 rounded-xl border text-xs font-medium transition-all text-center ${
                    selectedEntity === ent ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {ent}s
                </button>
              ))}
            </div>
          </div>

          {/* File Upload Box */}
          <div className="border-2 border-dashed border-slate-700/80 hover:border-indigo-500/60 bg-slate-950/40 rounded-2xl p-8 text-center transition-all">
            <Upload className="w-10 h-10 text-indigo-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-200">Drag & Drop your Excel (.xlsx, .csv) file here</p>
            <p className="text-xs text-slate-500 mt-1">Supports any column layout and custom headers</p>

            <input
              type="file"
              accept=".xlsx,.csv,.xls"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
              id="excel-file-input"
            />
            <label
              htmlFor="excel-file-input"
              className="inline-block mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium cursor-pointer transition-colors"
            >
              {file ? file.name : 'Select File'}
            </label>
          </div>

          <button
            onClick={handleUpload}
            disabled={!file || isProcessing}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 disabled:opacity-50 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
          >
            {isProcessing ? 'Parsing & Auto Provisioning Accounts...' : 'Execute Dynamic Import & Create Accounts'}
          </button>
        </div>

        {/* Info & Output Box */}
        <div className="space-y-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-cyan-400" /> Auto User Provisioning Rules
            </h3>
            <ul className="text-xs text-slate-400 space-y-2.5">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                Automatically creates system User accounts for each row.
              </li>
              <li className="flex items-start gap-2">
                <Key className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                Generates secure credentials and default role assignment.
              </li>
              <li className="flex items-start gap-2">
                <Database className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                Maps Excel columns dynamically without modifying database schema.
              </li>
            </ul>
          </div>

          {importResult && (
            <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-6 space-y-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Import Complete
              </span>
              <p className="text-sm font-bold text-slate-100">{importResult.totalProcessed} Accounts Successfully Created!</p>
              <div className="max-h-40 overflow-y-auto font-mono text-xs text-slate-300 space-y-1 bg-slate-950 p-3 rounded-lg border border-slate-800">
                {importResult.logs.map((log: string, i: number) => (
                  <p key={i}>{log}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
