import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, FileText } from 'lucide-react';
import { FeeInvoice, PaymentStatus, FEE_TYPE_LABELS, PAYMENT_STATUS_LABELS, getPaymentStatusColor } from '../../../types/fee.types';
import { cn } from '../../../lib/cn';

interface FeeInvoiceTableRowProps {
  invoice: FeeInvoice;
  onRecordPayment: (invoice: FeeInvoice) => void;
  onViewDetails: (invoice: FeeInvoice) => void;
}

export const FeeInvoiceTableRow: React.FC<FeeInvoiceTableRowProps> = ({
  invoice,
  onRecordPayment,
  onViewDetails,
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <motion.tr 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="border-b border-slate-800 hover:bg-[#172033] transition-colors group"
    >
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-[#0F172A] rounded-lg border border-slate-700">
            <FileText className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-200">{invoice.invoiceNumber}</div>
            <div className="text-xs text-slate-500">{new Date(invoice.issueDate).toLocaleDateString()}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm font-medium text-slate-200">{invoice.studentName}</div>
        <div className="text-xs text-slate-500">{invoice.studentEnrollmentNumber}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-slate-800 text-slate-300 border border-slate-700">
          {FEE_TYPE_LABELS[invoice.feeType]}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-slate-200">{formatCurrency(invoice.totalAmount)}</div>
        {invoice.dueAmount > 0 && (
          <div className="text-xs text-amber-500">Due: {formatCurrency(invoice.dueAmount)}</div>
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={cn(
          "px-2.5 py-1 text-xs font-medium rounded-full border",
          getPaymentStatusColor(invoice.status)
        )}>
          {PAYMENT_STATUS_LABELS[invoice.status]}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <div className="flex items-center justify-end space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onViewDetails(invoice)}
            className="text-slate-400 hover:text-indigo-400 transition-colors"
          >
            View
          </button>
          {[PaymentStatus.Pending, PaymentStatus.Partial, PaymentStatus.Overdue].includes(invoice.status) && (
            <button
              onClick={() => onRecordPayment(invoice)}
              className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-medium rounded-lg transition-colors"
            >
              <DollarSign className="w-3 h-3" />
              <span>Pay</span>
            </button>
          )}
        </div>
      </td>
    </motion.tr>
  );
};
