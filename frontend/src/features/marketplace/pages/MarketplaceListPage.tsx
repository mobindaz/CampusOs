import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, LayoutGrid, List } from 'lucide-react';
import { MarketplaceStats } from '../components/MarketplaceStats';
import { MarketplaceFilters } from '../components/MarketplaceFilters';
import { MarketplaceGrid } from '../components/MarketplaceGrid';
import { CreateItemModal } from '../components/CreateItemModal';
import { ExportMarketplaceMenu } from '../components/ExportMarketplaceMenu';
import { useMarketplaceItems } from '../hooks/useMarketplaceItems';
import { useMyListings } from '../hooks/useMyListings';
import { MarketplaceItemsQueryParams, ListingStatus } from '../../../types/marketplace.types';
import { Pagination } from '../../../components/shared/Pagination';
import { useUpdateItemStatus } from '../hooks/useUpdateItemStatus';
import { ItemInquiriesModal } from '../components/ItemInquiriesModal';

export const MarketplaceListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'storefront' | 'mylistings'>('storefront');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  // Storefront state
  const [filters, setFilters] = useState<MarketplaceItemsQueryParams>({
    pageNumber: 1,
    pageSize: 12,
  });
  const { data: marketplaceData, isLoading: isLoadingItems } = useMarketplaceItems(filters);

  // My Listings state
  const { data: myListings, isLoading: isLoadingMyListings } = useMyListings();
  const { mutate: updateStatus } = useUpdateItemStatus();
  
  // Inquiries Modal state
  const [inquiriesModalOpen, setInquiriesModalOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedItemTitle, setSelectedItemTitle] = useState('');

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, pageNumber: page }));
  };

  const handleStatusChange = (id: string, currentStatus: ListingStatus) => {
    const newStatus = currentStatus === ListingStatus.Active ? ListingStatus.Sold : ListingStatus.Active;
    updateStatus({ id, status: newStatus });
  };

  const openInquiries = (id: string, title: string) => {
    setSelectedItemId(id);
    setSelectedItemTitle(title);
    setInquiriesModalOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Campus Marketplace</h1>
          <p className="text-slate-400 mt-1">Buy, sell, and trade essentials with fellow students</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          {activeTab === 'storefront' && <ExportMarketplaceMenu currentFilters={filters} />}
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex-1 md:flex-none flex items-center justify-center px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors font-medium shadow-lg shadow-indigo-500/20"
          >
            <Plus size={20} className="mr-1" />
            Sell Item
          </button>
        </div>
      </div>

      <div className="flex border-b border-slate-700/50 mb-6">
        <button
          onClick={() => setActiveTab('storefront')}
          className={`pb-3 px-4 font-medium transition-colors border-b-2 ${
            activeTab === 'storefront' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center">
            <LayoutGrid size={18} className="mr-2" />
            Storefront
          </div>
        </button>
        <button
          onClick={() => setActiveTab('mylistings')}
          className={`pb-3 px-4 font-medium transition-colors border-b-2 ${
            activeTab === 'mylistings' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center">
            <List size={18} className="mr-2" />
            My Listings & Inquiries
          </div>
        </button>
      </div>

      {activeTab === 'storefront' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <MarketplaceStats />
          <MarketplaceFilters filters={filters} setFilters={setFilters} />
          
          <MarketplaceGrid 
            items={marketplaceData?.items || []} 
            isLoading={isLoadingItems} 
          />
          
          {marketplaceData && marketplaceData.totalPages > 1 && (
            <div className="mt-8 flex justify-center">
              <Pagination
                currentPage={marketplaceData.pageNumber}
                totalPages={marketplaceData.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'mylistings' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {isLoadingMyListings ? (
            <div className="text-center py-12 text-slate-400">Loading your listings...</div>
          ) : !myListings || myListings.length === 0 ? (
            <div className="text-center py-16 bg-slate-800/50 rounded-xl border border-slate-700">
              <p className="text-slate-400 mb-4">You haven't listed any items yet.</p>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-lg hover:bg-indigo-500 hover:text-white transition-colors"
              >
                Create your first listing
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myListings.map(item => (
                <div key={item.id} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
                   {item.thumbnailUrl && (
                    <div className="h-40 w-full overflow-hidden">
                      <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-indigo-400 font-bold mb-4">{item.currency || '₹'} {item.price.toLocaleString()}</p>
                    
                    <div className="mt-auto flex flex-col gap-2">
                      <button 
                        onClick={() => openInquiries(item.id, item.title)}
                        className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors flex items-center justify-center text-sm"
                      >
                        View Inquiries
                      </button>
                      <button
                        onClick={() => handleStatusChange(item.id, item.status)}
                        className={`w-full py-2 rounded-lg transition-colors flex items-center justify-center text-sm ${
                          item.status === ListingStatus.Active 
                            ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
                        }`}
                      >
                        {item.status === ListingStatus.Active ? 'Mark as Sold' : 'Reactivate Listing'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      <CreateItemModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
      
      <ItemInquiriesModal 
        isOpen={inquiriesModalOpen} 
        onClose={() => setInquiriesModalOpen(false)}
        itemId={selectedItemId}
        itemTitle={selectedItemTitle}
      />
    </div>
  );
};
