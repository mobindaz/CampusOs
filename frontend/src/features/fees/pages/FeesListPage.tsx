import React, { useState } from 'react';
import { Plus, CreditCard } from 'lucide-react';
import { FeeStats } from '../components/FeeStats';
import { FeeFilters } from '../components/FeeFilters';
import { FeeInvoiceTable } from '../components/FeeInvoiceTable';
import { RecordPaymentModal } from '../components/RecordPaymentModal';
import { FeeStructureModal } from '../components/FeeStructureModal';
import { GenerateInvoiceModal } from '../components/GenerateInvoiceModal';
import { ExportFeeMenu } from '../components/ExportFeeMenu';
import { useFeeStats } from '../hooks/useFeeStats';
import { useFeeInvoices } from '../hooks/useFeeInvoices';
import { FeeInvoicesQueryParams, FeeType, PaymentStatus, FeeInvoice } from '../../../types/fee.types';
import { useNavigate } from 'react-router-dom';

export const FeesListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'invoices' | 'structures' | 'receipts'>('invoices');
  
  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [feeType, setFeeType] = useState<FeeType>();
  const [status, setStatus] = useState<PaymentStatus>();
  
  // Modals state
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<FeeInvoice | null>(null);
  const [isStructureModalOpen, setIsStructureModalOpen] = useState(false);
  const [isGenerateInvoiceOpen, setIsGenerateInvoiceOpen] = useState(false);

  const navigate = useNavigate();

  const queryParams: FeeInvoicesQueryParams = {
    searchTerm,
    feeType,
    status,
    pageNumber: 1,
    pageSize: 10,
  };

  const { data: stats, isLoading: isStatsLoading } = useFeeStats();
  const { data: invoicesData, isLoading: isInvoicesLoading } = useFeeInvoices(queryParams);

  const handleRecordPayment = (invoice: FeeInvoice) => {
    setSelectedInvoice(invoice);
    setIsRecordPaymentOpen(true);
  };

  const handleViewDetails = (invoice: FeeInvoice) => {
    navigate(`/fees/invoices/${invoice.id}`);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-indigo-500" />
            Fees & Payments
          </h1>
          <p className="text-sm text-slate-400 mt-1">Manage fee structures, invoices, and payment collections.</p>
        </div>
        <div className="flex items-center gap-3">
          <ExportFeeMenu queryParams={queryParams} />
          <button
            onClick={() => setIsGenerateInvoiceOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Generate Invoice</span>
          </button>
        </div>
      </div>

      <div className="flex space-x-1 bg-[#1E293B] p-1 rounded-lg w-fit border border-slate-800">
        {(['invoices', 'structures', 'receipts'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-md capitalize transition-colors ${
              activeTab === tab 
                ? 'bg-[#0F172A] text-white shadow-sm border border-slate-700' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#0F172A]/50'
            }`}
          >
            {tab.replace('-', ' ')}
          </button>
        ))}
      </div>

      {activeTab === 'invoices' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <FeeStats stats={stats} isLoading={isStatsLoading} />
          
          <div className="bg-[#1E293B] p-6 rounded-xl border border-slate-800">
            <FeeFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              feeType={feeType}
              onFeeTypeChange={setFeeType}
              status={status}
              onStatusChange={setStatus}
            />
            
            <FeeInvoiceTable
              invoices={invoicesData?.items || []}
              isLoading={isInvoicesLoading}
              onRecordPayment={handleRecordPayment}
              onViewDetails={handleViewDetails}
            />
          </div>
        </div>
      )}

      {activeTab === 'structures' && (
        <div className="bg-[#1E293B] p-6 rounded-xl border border-slate-800 min-h-[400px] flex flex-col items-center justify-center space-y-4">
          <div className="text-center space-y-2">
            <h3 className="text-lg font-medium text-slate-200">Fee Structures</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">Manage academic fee structures across departments and semesters.</p>
          </div>
          <button
            onClick={() => setIsStructureModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-[#0F172A] hover:bg-slate-800 border border-slate-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Create Structure</span>
          </button>
        </div>
      )}

      {activeTab === 'receipts' && (
        <div className="bg-[#1E293B] p-6 rounded-xl border border-slate-800 min-h-[400px] flex items-center justify-center">
          <p className="text-slate-400">Payment receipts history will appear here.</p>
        </div>
      )}

      <RecordPaymentModal
        isOpen={isRecordPaymentOpen}
        onClose={() => {
          setIsRecordPaymentOpen(false);
          setSelectedInvoice(null);
        }}
        invoice={selectedInvoice}
      />

      <FeeStructureModal
        isOpen={isStructureModalOpen}
        onClose={() => setIsStructureModalOpen(false)}
      />

      <GenerateInvoiceModal
        isOpen={isGenerateInvoiceOpen}
        onClose={() => setIsGenerateInvoiceOpen(false)}
      />
    </div>
  );
};
