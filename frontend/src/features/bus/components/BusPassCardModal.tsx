import React from 'react';
import { BusPass } from '../../../types/bus.types';
import { Modal } from '../../../components/shared/Modal';
import { Printer, QrCode } from 'lucide-react';
import { formatDate } from '../../../lib/helpers/dateHelpers';

interface BusPassCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  pass: BusPass | null;
}

export const BusPassCardModal: React.FC<BusPassCardModalProps> = ({ isOpen, onClose, pass }) => {
  if (!pass) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Digital Bus Pass" maxWidth="max-w-md">
      <div className="print:hidden flex justify-end mb-4">
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 rounded-md transition-colors"
        >
          <Printer className="w-4 h-4" /> Print Pass
        </button>
      </div>

      <div className="bg-gradient-to-br from-indigo-500 to-cyan-500 p-1 rounded-2xl print:p-0 print:bg-none">
        <div className="bg-[#0F172A] rounded-xl p-6 relative overflow-hidden print:bg-white print:text-black">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-white print:text-black">Campus Life OS</h2>
            <p className="text-indigo-400 text-sm font-medium print:text-gray-600">Transport Pass</p>
          </div>

          <div className="flex gap-6">
            {/* Left side info */}
            <div className="flex-1 space-y-4">
              <div>
                <p className="text-xs text-slate-400 uppercase print:text-gray-500">Student Name</p>
                <p className="font-semibold text-slate-100 print:text-black text-lg">{pass.studentName}</p>
                <p className="text-sm text-slate-400 print:text-gray-600">{pass.enrollmentNumber}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 uppercase print:text-gray-500">Route & Stop</p>
                <p className="font-medium text-slate-200 print:text-black">{pass.routeName}</p>
                <p className="text-sm text-slate-400 print:text-gray-600">Stop: {pass.pickupStop}</p>
              </div>

              <div className="flex gap-4">
                <div>
                  <p className="text-xs text-slate-400 uppercase print:text-gray-500">Valid From</p>
                  <p className="text-sm font-medium text-slate-200 print:text-black">
                  <span className="text-white font-medium">{formatDate(pass.validFrom)}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase print:text-gray-500">Valid To</p>
                  <p className="text-sm font-medium text-slate-200 print:text-black">
                    {formatDate(pass.validTo)}
                  </p>
                </div>
              </div>
            </div>

            {/* Right side Photo & QR */}
            <div className="flex flex-col items-center justify-between">
              <div className="w-24 h-24 bg-slate-800 rounded-lg border-2 border-slate-700 flex items-center justify-center overflow-hidden print:border-gray-300 print:bg-gray-100">
                {/* Photo Placeholder */}
                <div className="w-full h-full bg-slate-700/50 flex flex-col items-center justify-center text-slate-500">
                  <span className="text-xs mt-1">Photo</span>
                </div>
              </div>

              <div className="mt-4 flex flex-col items-center">
                <div className="bg-white p-1 rounded-lg">
                  <QrCode className="w-16 h-16 text-black" />
                </div>
                <p className="text-[10px] mt-1 text-slate-400 print:text-gray-500 font-mono">{pass.passNumber}</p>
              </div>
            </div>
          </div>

          {/* Background watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -z-10 print:hidden" />
        </div>
      </div>
    </Modal>
  );
};
