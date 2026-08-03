import React from 'react';
import { MarketplaceCard } from './MarketplaceCard';
import { MarketplaceItemListItem } from '../../../types/marketplace.types';
import { EmptyState } from '../../../components/shared/EmptyState';
import { Store } from 'lucide-react';

interface MarketplaceGridProps {
  items: MarketplaceItemListItem[];
  isLoading: boolean;
}

export const MarketplaceGrid: React.FC<MarketplaceGridProps> = ({ items, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="bg-slate-800 rounded-xl border border-slate-700/50 h-[380px] overflow-hidden animate-pulse">
            <div className="h-48 bg-slate-700/50 w-full"></div>
            <div className="p-4 flex flex-col h-[calc(100%-12rem)]">
              <div className="h-6 bg-slate-700 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-slate-700 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-slate-700 rounded w-1/3 mb-auto"></div>
              <div className="h-10 bg-slate-700 rounded w-full mt-4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="py-12 bg-slate-800/50 rounded-xl border border-slate-700/50">
        <EmptyState
          icon={Store}
          title="No items found"
          description="We couldn't find any items matching your criteria. Try adjusting your filters."
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((item) => (
        <MarketplaceCard key={item.id} item={item} />
      ))}
    </div>
  );
};
