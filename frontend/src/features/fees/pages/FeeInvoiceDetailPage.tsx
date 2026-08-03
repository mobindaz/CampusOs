import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer, DollarSign } from 'lucide-react';
import { useFeeInvoice } from '../hooks/useFeeInvoice';
import { PaymentReceiptModal } from '../components/PaymentReceiptModal';
import { RecordPaymentModal } from '../components/RecordPaymentModal';
import { FEE_TYPE_LABELS, PAYMENT_STATUS_LABELS, getPaymentStatusColor, FeePayment, PaymentStatus, PAYMENT_METHOD_LABELS } from '../../../types/fee.types';
import { cn } from '../../../lib/cn';

export const FeeInvoiceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: invoice, isLoading } = useFeeInvoice(id || '');

  const [selectedPayment, setSelectedPayment] = useState<FeePayment | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);

  if (isLoading) {
    return <div className="p-8 text-center text-slate-400">Loading invoice details...</div>;
  }

  if (!invoice) {
    return <div className="p-8 text-center text-red-400">Invoice not found.</div>;
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate('/fees')}
        className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Fees</span>
      </button>

      <div className="bg-[#1E293B] border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-6 md:p-8 border-b border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Invoice {invoice.invoiceNumber}</h1>
            <p className="text-sm text-slate-400 mt-1">Issued on {new Date(invoice.issueDate).toLocaleDateString()}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={cn(
              "px-3 py-1 text-sm font-medium rounded-full border",
              getPaymentStatusColor(invoice.status)
            )}>
              {PAYMENT_STATUS_LABELS[invoice.status]}
            </span>
            {[PaymentStatus.Pending, PaymentStatus.Partial, PaymentStatus.Overdue].includes(invoice.status) && (
              <button
                onClick={() => setIsRecordPaymentOpen(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <DollarSign className="w-4 h-4" />
                <span>Pay Now</span>
              </button>
            )}
          </div>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Student Details</h3>
            <div className="space-y-1">
              <p className="font-medium text-slate-200">{invoice.studentName}</p>
              <p className="text-sm text-slate-400">ID: {invoice.studentEnrollmentNumber}</p>
              <p className="text-sm text-slate-400">Department: {invoice.departmentId}</p>
              <p className="text-sm text-slate-400">Semester: {invoice.semester}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Invoice Details</h3>
            <div className="space-y-1">
              <p className="text-sm text-slate-400">Type: <span className="text-slate-200">{FEE_TYPE_LABELS[invoice.feeType]}</span></p>
              <p className="text-sm text-slate-400">Due Date: <span className="text-slate-200">{new Date(invoice.dueDate).toLocaleDateString()}</span></p>
              <p className="text-sm text-slate-400">Academic Year: <span className="text-slate-200">{invoice.academicYear}</span></p>
            </div>
          </div>
        </div>

        <div className="px-6 md:px-8 py-6 bg-[#0F172A]/50 border-t border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-400">Total Amount</span>
            <span className="text-lg font-semibold text-slate-200">{formatCurrency(invoice.totalAmount)}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-400">Paid Amount</span>
            <span className="text-emerald-400">{formatCurrency(invoice.paidAmount)}</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-800/50 mt-2">
            <span className="font-medium text-slate-200">Amount Due</span>
            <span className="text-xl font-bold text-amber-500">{formatCurrency(invoice.dueAmount)}</span>
          </div>
        </div>

        {invoice.payments && invoice.payments.length > 0 && (
          <div className="p-6 md:p-8 border-t border-slate-800">
            <h3 className="text-sm font-semibold text-white mb-4">Payment History</h3>
            <div className="space-y-3">
              {invoice.payments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 bg-[#0F172A] border border-slate-800 rounded-lg">
                  <div>
                    <p className="font-medium text-emerald-400">{formatCurrency(payment.amount)}</p>
                    <p className="text-xs text-slate-500">{new Date(payment.paymentDate).toLocaleDateString()} via {PAYMENT_METHOD_LABELS[payment.paymentMethod]}</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedPayment(payment);
                      setIsReceiptOpen(true);
                    }}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                    title="View Receipt"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <PaymentReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => {
          setIsReceiptOpen(false);
          setSelectedPayment(null);
        }}
        payment={selectedPayment}
        invoice={invoice}
      />

      <RecordPaymentModal
        isOpen={isRecordPaymentOpen}
        onClose={() => setIsRecordPaymentOpen(false)}
        invoice={invoice}
      />
    </div>
  );
};
