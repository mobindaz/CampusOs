import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Clock, ShieldCheck, Tag, Info, AlertTriangle, Eye, Image as ImageIcon } from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';
import { useMarketplaceItem } from '../hooks/useMarketplaceItem';
import { ContactSellerModal } from '../components/ContactSellerModal';
import { 
  ITEM_CATEGORY_LABELS, 
  ITEM_CONDITION_LABELS, 
  getItemConditionColor, 
  getListingStatusColor,
  LISTING_STATUS_LABELS,
  ListingStatus
} from '../../../types/marketplace.types';
import { Badge } from '../../../components/shared/Badge';
import { cn } from '../../../lib/cn';
import { useAuthStore } from '../../../store/authStore';

export const MarketplaceItemDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: item, isLoading, isError } = useMarketplaceItem(id || '');
  const { user } = useAuthStore();
  
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl animate-pulse">
        <div className="h-8 bg-slate-800 w-32 rounded mb-6"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-[400px] bg-slate-800 rounded-2xl"></div>
            <div className="flex gap-2">
              {[1, 2, 3].map(i => <div key={i} className="h-20 w-20 bg-slate-800 rounded-lg"></div>)}
            </div>
          </div>
          <div className="space-y-6">
            <div className="h-64 bg-slate-800 rounded-2xl"></div>
            <div className="h-48 bg-slate-800 rounded-2xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !item) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <AlertTriangle size={48} className="mx-auto text-amber-500 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Item not found</h2>
        <p className="text-slate-400 mb-6">The listing you are looking for doesn't exist or has been removed.</p>
        <button onClick={() => navigate('/marketplace')} className="px-6 py-2 bg-indigo-500 text-white rounded-lg">
          Back to Marketplace
        </button>
      </div>
    );
  }

  const isSoldOut = item.status === ListingStatus.Sold || item.status === ListingStatus.Reserved;
  const isOwner = user?.id === item.sellerId;
  const hasImages = item.imageUrls && item.imageUrls.length > 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <button 
        onClick={() => navigate('/marketplace')}
        className="flex items-center text-slate-400 hover:text-white transition-colors mb-6 group"
      >
        <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Images & Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Image Gallery */}
          <div className="bg-slate-800 rounded-2xl border border-slate-700/50 overflow-hidden">
            <div className="relative aspect-video bg-slate-900 flex items-center justify-center">
              {hasImages ? (
                <img 
                  src={item.imageUrls[activeImageIndex]} 
                  alt={item.title} 
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center text-slate-500">
                  <ImageIcon size={48} className="mb-2 opacity-50" />
                  <p>No images provided</p>
                </div>
              )}
              
              {isSoldOut && (
                <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center backdrop-blur-sm">
                  <div className="bg-slate-800 border border-slate-600 px-6 py-3 rounded-xl transform -rotate-6">
                    <span className="text-3xl font-black text-white tracking-widest uppercase">
                      {LISTING_STATUS_LABELS[item.status]}
                    </span>
                  </div>
                </div>
              )}
            </div>
            
            {/* Thumbnails */}
            {hasImages && item.imageUrls.length > 1 && (
              <div className="p-4 border-t border-slate-700/50 flex gap-3 overflow-x-auto custom-scrollbar">
                {item.imageUrls.map((url, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={cn(
                      "flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all",
                      activeImageIndex === idx ? "border-indigo-500" : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  >
                    <img src={url} alt={`Thumbnail ${idx+1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Item Description */}
          <div className="bg-slate-800 rounded-2xl border border-slate-700/50 p-6 lg:p-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center">
              <Info size={20} className="mr-2 text-indigo-400" /> Description
            </h2>
            <div className="prose prose-invert max-w-none text-slate-300">
              {item.description.split('\n').map((paragraph, i) => (
                <p key={i} className="mb-4">{paragraph}</p>
              ))}
            </div>
            
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-slate-700/50">
              <div>
                <p className="text-sm text-slate-500 mb-1">Category</p>
                <p className="font-medium text-slate-200">{ITEM_CATEGORY_LABELS[item.category]}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Condition</p>
                <Badge className={cn("text-xs font-semibold", getItemConditionColor(item.condition))}>
                  {ITEM_CONDITION_LABELS[item.condition]}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Listed On</p>
                <p className="font-medium text-slate-200">{format(new Date(item.createdAt), 'MMM d, yyyy')}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Views</p>
                <p className="font-medium text-slate-200 flex items-center">
                  <Eye size={14} className="mr-1 text-slate-400" /> {item.views}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Seller Info */}
        <div className="space-y-6">
          {/* Pricing Card */}
          <div className="bg-slate-800 rounded-2xl border border-slate-700/50 p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <Badge className={cn("text-xs font-semibold backdrop-blur-md shadow-sm border", getListingStatusColor(item.status))}>
                {LISTING_STATUS_LABELS[item.status]}
              </Badge>
            </div>
            
            <h1 className="text-2xl font-bold text-white pr-20 mb-2 leading-tight">{item.title}</h1>
            
            <div className="flex items-end gap-2 mb-6">
              <span className="text-4xl font-black text-indigo-400">
                {item.currency || '₹'}{item.price.toLocaleString()}
              </span>
              {item.negotiable && (
                <span className="text-sm text-slate-400 mb-1 flex items-center bg-slate-900 px-2 py-1 rounded-md">
                  <Tag size={12} className="mr-1" /> Negotiable
                </span>
              )}
            </div>

            <div className="space-y-3 mb-6 pb-6 border-b border-slate-700/50">
              <div className="flex items-start text-slate-300">
                <MapPin size={18} className="mr-3 text-slate-500 shrink-0 mt-0.5" />
                <span>{item.location}</span>
              </div>
              <div className="flex items-center text-slate-300">
                <Clock size={18} className="mr-3 text-slate-500 shrink-0" />
                <span>Listed {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</span>
              </div>
            </div>

            {!isOwner && !isSoldOut ? (
              <button 
                onClick={() => setIsContactModalOpen(true)}
                className="w-full py-3.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center transform active:scale-[0.98]"
              >
                Contact Seller
              </button>
            ) : isOwner ? (
              <div className="w-full py-3 bg-slate-700 text-slate-300 rounded-xl font-medium text-center cursor-default">
                This is your listing
              </div>
            ) : (
              <div className="w-full py-3 bg-slate-900 border border-slate-700 text-slate-500 rounded-xl font-bold text-center uppercase tracking-wider">
                Item Unavailable
              </div>
            )}
          </div>

          {/* Seller Info Card */}
          <div className="bg-slate-800 rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Seller Information</h3>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xl font-bold mr-4 border border-indigo-500/30">
                {item.sellerName.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-lg font-bold text-white">{item.sellerName}</p>
                <div className="flex items-center text-emerald-400 text-xs font-medium mt-1">
                  <ShieldCheck size={14} className="mr-1" /> Verified Student
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 text-center mt-4 pt-4 border-t border-slate-700/50">
              For your safety, always meet in public campus areas for exchanges.
            </p>
          </div>
        </div>
      </div>

      {item && (
        <ContactSellerModal 
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
          item={item}
        />
      )}
    </div>
  );
};
