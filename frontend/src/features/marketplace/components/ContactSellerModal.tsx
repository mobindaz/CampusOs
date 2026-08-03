import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send } from 'lucide-react';
import { sendInquirySchema, SendInquirySchema } from '../schemas/marketplace.schema';
import { useSendInquiry } from '../hooks/useSendInquiry';
import { MarketplaceItemDetail } from '../../../types/marketplace.types';
import { Modal } from '../../../components/shared/Modal';

interface ContactSellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: MarketplaceItemDetail;
}

export const ContactSellerModal: React.FC<ContactSellerModalProps> = ({ isOpen, onClose, item }) => {
  const { mutate: sendInquiry, isPending } = useSendInquiry();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<SendInquirySchema>({
    resolver: zodResolver(sendInquirySchema),
  });

  const onSubmit = (data: SendInquirySchema) => {
    sendInquiry(
      { itemId: item.id, data },
      {
        onSuccess: () => {
          reset();
          onClose();
        },
      }
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Contact Seller: ${item.sellerName}`}>
      <div className="mb-6 flex items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
        {item.thumbnailUrl && (
          <img src={item.thumbnailUrl} alt={item.title} className="w-16 h-16 rounded-lg object-cover mr-4" />
        )}
        <div>
          <h4 className="font-medium text-white">{item.title}</h4>
          <p className="text-indigo-400 font-bold">{item.currency || '₹'} {item.price.toLocaleString()}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Your Message</label>
          <textarea
            {...register('message')}
            rows={4}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 resize-none"
            placeholder={`Hi ${item.sellerName}, is this still available?`}
          />
          {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
        </div>

        {item.negotiable && (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Make an Offer (Optional, ₹)</label>
            <input
              type="number"
              {...register('offerPrice', { valueAsNumber: true, setValueAs: v => v === "" ? undefined : parseInt(v, 10) })}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
              placeholder={item.price.toString()}
            />
            {errors.offerPrice && <p className="text-red-400 text-xs mt-1">{errors.offerPrice.message}</p>}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Your Contact Number</label>
          <input
            {...register('contactNumber')}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
            placeholder="+91 9876543210"
          />
          {errors.contactNumber && <p className="text-red-400 text-xs mt-1">{errors.contactNumber.message}</p>}
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-slate-700/50 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="px-6 py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition-colors disabled:opacity-50 flex items-center"
          >
            {isPending ? 'Sending...' : (
              <>
                <Send size={16} className="mr-2" /> Send Message
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
};
