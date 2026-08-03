import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Phone, MessageSquare, IndianRupee } from 'lucide-react';
import { useItemInquiries } from '../hooks/useMyListings';
import { Modal } from '../../../components/shared/Modal';
import { EmptyState } from '../../../components/shared/EmptyState';

interface ItemInquiriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemId: string | null;
  itemTitle: string;
}

export const ItemInquiriesModal: React.FC<ItemInquiriesModalProps> = ({ isOpen, onClose, itemId, itemTitle }) => {
  const { data: inquiries, isLoading } = useItemInquiries(itemId || '', isOpen && !!itemId);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Inquiries for: ${itemTitle}`} size="lg">
      <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 animate-pulse h-32"></div>
            ))}
          </div>
        ) : inquiries && inquiries.length > 0 ? (
          inquiries.map((inquiry) => (
            <div key={inquiry.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
              
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-white text-lg">{inquiry.buyerName}</h4>
                  <span className="text-xs text-slate-400">
                    {formatDistanceToNow(new Date(inquiry.createdAt), { addSuffix: true })}
                  </span>
                </div>
                {inquiry.offerPrice && (
                  <div className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-lg border border-emerald-500/20 flex items-center font-bold">
                    Offer: ₹{inquiry.offerPrice.toLocaleString()}
                  </div>
                )}
              </div>
              
              <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50 mb-4 text-slate-300 text-sm italic">
                "{inquiry.message}"
              </div>
              
              <div className="flex items-center justify-between border-t border-slate-700/50 pt-3">
                <a 
                  href={`tel:${inquiry.buyerContact}`} 
                  className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors text-sm font-medium"
                >
                  <Phone size={14} className="mr-2" />
                  {inquiry.buyerContact}
                </a>
                
                <a 
                  href={`https://wa.me/${inquiry.buyerContact.replace(/\D/g, '')}?text=Hi%20${inquiry.buyerName},%20regarding%20your%20inquiry%20for%20${encodeURIComponent(itemTitle)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-green-400 hover:text-green-300 transition-colors text-sm font-medium bg-green-400/10 px-3 py-1.5 rounded-lg"
                >
                  <MessageSquare size={14} className="mr-2" />
                  WhatsApp
                </a>
              </div>
            </div>
          ))
        ) : (
          <EmptyState
            icon={MessageSquare}
            title="No Inquiries Yet"
            description="You haven't received any messages for this item yet."
          />
        )}
      </div>
      
      <div className="mt-6 pt-4 border-t border-slate-700 flex justify-end">
        <button onClick={onClose} className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
          Close
        </button>
      </div>
    </Modal>
  );
};
