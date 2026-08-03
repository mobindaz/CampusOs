import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Eye, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { 
  MarketplaceItemListItem, 
  ITEM_CATEGORY_LABELS, 
  ITEM_CONDITION_LABELS,
  getItemConditionColor,
  getListingStatusColor,
  LISTING_STATUS_LABELS,
  ListingStatus
} from '../../../types/marketplace.types';
import { Badge } from '../../../components/shared/Badge';
import { cn } from '../../../lib/cn';

interface MarketplaceCardProps {
  item: MarketplaceItemListItem;
}

export const MarketplaceCard: React.FC<MarketplaceCardProps> = ({ item }) => {
  const isSoldOut = item.status === ListingStatus.Sold || item.status === ListingStatus.Reserved;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-slate-800 rounded-xl border border-slate-700/50 overflow-hidden shadow-lg flex flex-col group relative"
    >
      {/* Image Container */}
      <div className="relative h-48 bg-slate-900 w-full overflow-hidden">
        {item.thumbnailUrl ? (
          <img 
            src={item.thumbnailUrl} 
            alt={item.title} 
            className={cn("w-full h-full object-cover transition-transform duration-300 group-hover:scale-105", isSoldOut && "opacity-50 grayscale")}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500">
            No Image
          </div>
        )}
        
        {/* Status Overlay */}
        {isSoldOut && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-slate-900/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-slate-700 transform -rotate-12">
              <span className="text-xl font-bold uppercase tracking-wider text-white">
                {LISTING_STATUS_LABELS[item.status]}
              </span>
            </div>
          </div>
        )}

        {/* Floating Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <Badge className={cn("text-xs font-semibold backdrop-blur-md shadow-sm border", getItemConditionColor(item.condition))}>
            {ITEM_CONDITION_LABELS[item.condition]}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
           <Badge className="bg-slate-900/80 text-white border-slate-700/50 text-xs backdrop-blur-md">
            {ITEM_CATEGORY_LABELS[item.category]}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white line-clamp-1 flex-1 pr-2" title={item.title}>
            {item.title}
          </h3>
          <span className="text-lg font-bold text-indigo-400 whitespace-nowrap">
            {item.currency || '₹'} {item.price.toLocaleString()}
          </span>
        </div>

        <div className="text-sm text-slate-400 mb-4 flex-1">
          <div className="flex items-center mb-1">
            <MapPin size={14} className="mr-1.5 text-slate-500" />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="flex items-center text-xs text-slate-500 mt-2 gap-4">
            <span className="flex items-center">
              <Clock size={12} className="mr-1" />
              {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
            </span>
            <span className="flex items-center">
              <Eye size={12} className="mr-1" />
              {item.views} views
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-3 border-t border-slate-700/50 flex items-center justify-between">
          <div className="flex items-center text-sm">
            <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 mr-2 uppercase">
              {item.sellerName.substring(0, 2)}
            </div>
            <span className="text-slate-300 truncate max-w-[100px]">{item.sellerName}</span>
          </div>
          
          <Link 
            to={`/marketplace/${item.id}`}
            className={cn(
              "text-sm font-medium px-4 py-1.5 rounded-lg transition-colors",
              isSoldOut 
                ? "bg-slate-700/50 text-slate-400 cursor-not-allowed" 
                : "bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white"
            )}
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
