import React, { useState } from 'react';
import { LibraryAnalytics, PlacementAnalytics, TransportAnalytics } from '../../../types/reports.types';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  libraryData: LibraryAnalytics | undefined;
  placementData: PlacementAnalytics | undefined;
  transportData: TransportAnalytics | undefined;
  isLoading: boolean;
}

export const DomainAnalyticsTabs: React.FC<Props> = ({ libraryData, placementData, transportData, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'library' | 'placement' | 'transport'>('library');

  if (isLoading) return <div className="h-96 bg-[#1E293B] rounded-xl animate-pulse" />;

  return (
    <div className="bg-[#1E293B] border border-slate-700 rounded-xl overflow-hidden">
      <div className="flex border-b border-slate-700">
        <button onClick={() => setActiveTab('library')} className={`flex-1 py-4 text-sm font-medium transition-colors ${activeTab === 'library' ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' : 'text-slate-400 hover:text-white hover:bg-slate-800/30'}`}>Library</button>
        <button onClick={() => setActiveTab('placement')} className={`flex-1 py-4 text-sm font-medium transition-colors ${activeTab === 'placement' ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' : 'text-slate-400 hover:text-white hover:bg-slate-800/30'}`}>Placement</button>
        <button onClick={() => setActiveTab('transport')} className={`flex-1 py-4 text-sm font-medium transition-colors ${activeTab === 'transport' ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' : 'text-slate-400 hover:text-white hover:bg-slate-800/30'}`}>Transport</button>
      </div>
      
      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'library' && libraryData && (
            <motion.div key="lib" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-white">{libraryData.totalBooks}</p><p className="text-xs text-slate-400">Total Books</p></div>
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-blue-400">{libraryData.totalBorrowed}</p><p className="text-xs text-slate-400">Borrowed</p></div>
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-rose-400">{libraryData.totalOverdue}</p><p className="text-xs text-slate-400">Overdue</p></div>
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-emerald-400">₹{libraryData.totalFineCollected}</p><p className="text-xs text-slate-400">Fines</p></div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-400 mb-4">Top Borrowed Books</h4>
                <div className="space-y-2">
                  {libraryData.topBorrowedBooks.map(b => (
                    <div key={b.bookId} className="flex justify-between items-center p-3 bg-[#0F172A] rounded-lg">
                      <div><p className="text-white text-sm">{b.title}</p><p className="text-xs text-slate-500">{b.author}</p></div>
                      <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-xs rounded">{b.timesIssued} issues</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'placement' && placementData && (
            <motion.div key="place" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-white">{placementData.totalEligibleStudents}</p><p className="text-xs text-slate-400">Eligible</p></div>
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-emerald-400">{placementData.placementRatePercentage}%</p><p className="text-xs text-slate-400">Placed</p></div>
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-purple-400">{placementData.highestCtcLpa}L</p><p className="text-xs text-slate-400">Highest CTC</p></div>
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-blue-400">{placementData.averageCtcLpa}L</p><p className="text-xs text-slate-400">Avg CTC</p></div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-400 mb-4">Top Recruiters</h4>
                <div className="space-y-2">
                  {placementData.topRecruiters.map(r => (
                    <div key={r.companyName} className="flex justify-between items-center p-3 bg-[#0F172A] rounded-lg">
                      <p className="text-white text-sm font-medium">{r.companyName}</p>
                      <div className="flex gap-4">
                        <span className="text-xs text-slate-400">{r.offersCount} Offers</span>
                        <span className="text-xs text-emerald-400 font-medium">{r.averagePackageLpa}L Avg</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'transport' && transportData && (
            <motion.div key="trans" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-white">{transportData.totalRoutes}</p><p className="text-xs text-slate-400">Routes</p></div>
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-blue-400">{transportData.activeBusesCount}</p><p className="text-xs text-slate-400">Active Buses</p></div>
                <div className="p-4 bg-[#0F172A] rounded-lg text-center"><p className="text-xl font-bold text-indigo-400">{transportData.activePassesCount}</p><p className="text-xs text-slate-400">Active Passes</p></div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-400 mb-4">Route Occupancy</h4>
                <div className="space-y-4">
                  {transportData.routeOccupancy.map(ro => (
                    <div key={ro.routeId}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white">{ro.routeName} ({ro.routeNumber})</span>
                        <span className="text-slate-300">{ro.occupiedSeats}/{ro.capacity} ({ro.occupancyPercentage}%)</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${ro.occupancyPercentage > 90 ? 'bg-rose-500' : ro.occupancyPercentage > 75 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${ro.occupancyPercentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
