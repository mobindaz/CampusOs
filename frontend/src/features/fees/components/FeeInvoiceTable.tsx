import React from 'react';
import { FeeInvoiceTableRow } from './FeeInvoiceTableRow';
import { FeeInvoice } from '../../../types/fee.types';

interface FeeInvoiceTableProps {
  invoices: FeeInvoice[];
  isLoading: boolean;
  onRecordPayment: (invoice: FeeInvoice) => void;
  onViewDetails: (invoice: FeeInvoice) => void;
}

export const FeeInvoiceTable: React.FC<FeeInvoiceTableProps> = ({
  invoices,
  isLoading,
  onRecordPayment,
  onViewDetails,
}) => {
  return (
    <div className="overflow-x-auto bg-[#1E293B] rounded-xl border border-slate-800">
      <table className="min-w-full divide-y divide-slate-800">
        <thead className="bg-[#0F172A]/50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Invoice Info</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Student</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Fee Type</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Amount</th>
            <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
            <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="animate-pulse">
                <td className="px-6 py-4"><div className="h-10 bg-slate-800 rounded"></div></td>
                <td className="px-6 py-4"><div className="h-10 bg-slate-800 rounded"></div></td>
                <td className="px-6 py-4"><div className="h-6 w-20 bg-slate-800 rounded-full"></div></td>
                <td className="px-6 py-4"><div className="h-10 bg-slate-800 rounded"></div></td>
                <td className="px-6 py-4"><div className="h-6 w-20 bg-slate-800 rounded-full"></div></td>
                <td className="px-6 py-4"></td>
              </tr>
            ))
          ) : invoices.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                No invoices found
              </td>
            </tr>
          ) : (
            invoices.map((invoice) => (
              <FeeInvoiceTableRow
                key={invoice.id}
                invoice={invoice}
                onRecordPayment={onRecordPayment}
                onViewDetails={onViewDetails}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
