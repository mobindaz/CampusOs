import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer } from 'lucide-react';
import { FeePayment, FeeInvoice, PAYMENT_METHOD_LABELS } from '../../../types/fee.types';

interface PaymentReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  payment: FeePayment | null;
  invoice: FeeInvoice | null;
}

export const PaymentReceiptModal: React.FC<PaymentReceiptModalProps> = ({ isOpen, onClose, payment, invoice }) => {
  if (!isOpen || !payment || !invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm print:bg-white print:p-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#1E293B] print:bg-white border border-slate-700 print:border-none rounded-xl shadow-xl w-full max-w-2xl overflow-hidden print:shadow-none"
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-800 print:hidden">
            <h2 className="text-lg font-semibold text-white">Payment Receipt</h2>
            <div className="flex gap-2">
              <button onClick={handlePrint} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                <Printer className="w-5 h-5" />
              </button>
              <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="p-8 print:p-12 space-y-8 print:text-black">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold text-white print:text-black">Campus Life OS</h1>
                <p className="text-slate-400 print:text-gray-600 text-sm mt-1">123 University Ave, College Town</p>
              </div>
              <div className="text-right">
                <h2 className="text-xl font-semibold text-indigo-400 print:text-black mb-1">RECEIPT</h2>
                <p className="text-sm text-slate-400 print:text-gray-600">Receipt No: RCPT-{payment.id.substring(0,8).toUpperCase()}</p>
                <p className="text-sm text-slate-400 print:text-gray-600">Date: {new Date(payment.paymentDate).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 py-6 border-y border-slate-800 print:border-gray-200">
              <div>
                <h3 className="text-xs font-semibold text-slate-500 print:text-gray-500 uppercase tracking-wider mb-2">Received From</h3>
                <p className="font-medium text-white print:text-black">{invoice.studentName}</p>
                <p className="text-sm text-slate-400 print:text-gray-600">Enr: {invoice.studentEnrollmentNumber}</p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-slate-500 print:text-gray-500 uppercase tracking-wider mb-2">Payment Details</h3>
                <p className="text-sm text-slate-300 print:text-gray-700"><span className="text-slate-500 print:text-gray-500">Method:</span> {PAYMENT_METHOD_LABELS[payment.paymentMethod]}</p>
                {payment.transactionReference && (
                  <p className="text-sm text-slate-300 print:text-gray-700"><span className="text-slate-500 print:text-gray-500">Ref:</span> {payment.transactionReference}</p>
                )}
                <p className="text-sm text-slate-300 print:text-gray-700"><span className="text-slate-500 print:text-gray-500">Invoice:</span> {invoice.invoiceNumber}</p>
              </div>
            </div>

            <div className="bg-[#0F172A] print:bg-gray-50 rounded-lg p-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-slate-400 print:text-gray-600">Amount Received</p>
                <p className="text-3xl font-bold text-emerald-400 print:text-green-700 mt-1">
                  ${payment.amount.toFixed(2)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400 print:text-gray-600">Recorded By</p>
                <p className="text-sm font-medium text-white print:text-black mt-1">{payment.recordedBy}</p>
              </div>
            </div>

            <div className="pt-16 pb-8 flex justify-between items-end border-t border-slate-800 print:border-gray-200">
              <div className="w-48 text-center">
                <div className="border-b border-slate-600 print:border-gray-400 mb-2"></div>
                <p className="text-xs text-slate-500 print:text-gray-500">Student Signature</p>
              </div>
              <div className="w-48 text-center">
                <div className="border-b border-slate-600 print:border-gray-400 mb-2"></div>
                <p className="text-xs text-slate-500 print:text-gray-500">Authorized Signatory</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
