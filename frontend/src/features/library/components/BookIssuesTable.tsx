import React from 'react';
import { BookIssue, BORROW_STATUS_LABELS, getBorrowStatusColor, BorrowStatus } from '../../../types/library.types';
import { Badge } from '../../../components/shared/Badge';
import { EmptyState } from '../../../components/shared/EmptyState';
import { ClipboardList, Undo2, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

interface BookIssuesTableProps {
  issues: BookIssue[];
  isLoading: boolean;
  onReturn: (issue: BookIssue) => void;
  onPayFine: (issueId: string) => void;
}

export const BookIssuesTable: React.FC<BookIssuesTableProps> = ({ issues, isLoading, onReturn, onPayFine }) => {
  if (isLoading) {
    return (
      <div className="w-full bg-[#1E293B] rounded-xl border border-slate-800 p-4 flex flex-col gap-4">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-16 bg-slate-800/50 rounded animate-pulse" />)}
      </div>
    );
  }

  if (issues.length === 0) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 p-8">
        <EmptyState icon={<ClipboardList className="w-8 h-8" />} title="No issues found" description="No books are currently issued matching your criteria." />
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[900px]">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700 text-slate-400 text-sm uppercase tracking-wider">
            <th className="p-4 font-medium">Book</th>
            <th className="p-4 font-medium">Borrower</th>
            <th className="p-4 font-medium">Issue / Due Date</th>
            <th className="p-4 font-medium">Status</th>
            <th className="p-4 font-medium">Fine</th>
            <th className="p-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {issues.map(issue => (
            <tr key={issue.id} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
              <td className="p-4">
                <p className="font-medium text-slate-200">{issue.bookTitle}</p>
                <p className="text-xs text-slate-400">ID: {issue.bookId.slice(0,8)}</p>
              </td>
              <td className="p-4">
                <p className="text-slate-200">{issue.borrowerName}</p>
                <Badge variant="outline" className="text-[10px] mt-1">{issue.borrowerType}</Badge>
              </td>
              <td className="p-4 text-sm text-slate-300">
                <p>Issued: {format(new Date(issue.issueDate), 'MMM d, yyyy')}</p>
                <p className={`font-medium ${new Date() > new Date(issue.dueDate) && issue.status === BorrowStatus.Issued ? 'text-red-400' : ''}`}>
                  Due: {format(new Date(issue.dueDate), 'MMM d, yyyy')}
                </p>
              </td>
              <td className="p-4">
                <Badge className={getBorrowStatusColor(issue.status)}>
                  {BORROW_STATUS_LABELS[issue.status]}
                </Badge>
              </td>
              <td className="p-4">
                {issue.fineAmount > 0 ? (
                  <span className={`font-medium ${issue.isFinePaid ? 'text-emerald-400' : 'text-rose-400'}`}>
                    ${issue.fineAmount} {issue.isFinePaid ? '(Paid)' : ''}
                  </span>
                ) : (
                  <span className="text-slate-500">-</span>
                )}
              </td>
              <td className="p-4 text-right">
                <div className="flex justify-end gap-2">
                  {issue.fineAmount > 0 && !issue.isFinePaid && (
                    <button onClick={() => onPayFine(issue.id)} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors" title="Pay Fine">
                      <DollarSign className="w-4 h-4" />
                    </button>
                  )}
                  {issue.status === BorrowStatus.Issued && (
                    <button onClick={() => onReturn(issue)} className="p-2 text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium">
                      <Undo2 className="w-4 h-4" /> Return
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
