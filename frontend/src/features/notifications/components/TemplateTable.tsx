import React from 'react';
import { useNotificationTemplates } from '../hooks/useNotificationTemplates';

export const TemplateTable: React.FC<{ onEdit: (id: string) => void }> = ({ onEdit }) => {
  const { data, isLoading } = useNotificationTemplates();

  if (isLoading) return <div className="text-slate-400 p-4">Loading templates...</div>;

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900/50">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-800 text-slate-300 text-sm font-semibold uppercase tracking-wider">
            <th className="p-4">Code</th>
            <th className="p-4">Name</th>
            <th className="p-4">Subject Preview</th>
            <th className="p-4">Status</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.map(t => (
            <tr key={t.id} className="border-b border-slate-700/50 hover:bg-slate-800/30">
              <td className="p-4 font-mono text-cyan-400 text-sm">{t.templateCode}</td>
              <td className="p-4 text-white">{t.templateName}</td>
              <td className="p-4 text-slate-400 truncate max-w-xs">{t.subject}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded text-xs ${t.isActive ? 'bg-green-500/20 text-green-400' : 'bg-slate-700 text-slate-400'}`}>
                  {t.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="p-4 text-right">
                <button onClick={() => onEdit(t.id)} className="text-indigo-400 hover:text-indigo-300 text-sm">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
