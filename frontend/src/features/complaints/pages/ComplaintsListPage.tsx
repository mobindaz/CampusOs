import React, { useState } from 'react';
import { ComplaintStats } from '../components/ComplaintStats';
import { ComplaintFilters } from '../components/ComplaintFilters';
import { ComplaintTable } from '../components/ComplaintTable';
import { FileComplaintModal } from '../components/FileComplaintModal';
import { ExportComplaintMenu } from '../components/ExportComplaintMenu';
import { useComplaints } from '../hooks/useComplaints';
import { useMyComplaints } from '../hooks/useMyComplaints';
import { ComplaintsQueryParams } from '../../../types/complaint.types';
import { Plus } from 'lucide-react';
import { cn } from '../../../lib/cn';

export const ComplaintsListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'my'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState<ComplaintsQueryParams>({
    pageNumber: 1,
    pageSize: 10
  });

  const { data: allComplaintsData, isLoading: isLoadingAll } = useComplaints(filters);
  const { data: myComplaints, isLoading: isLoadingMy } = useMyComplaints();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Grievance & Ticketing</h1>
          <p className="text-slate-400 mt-1">Manage and track campus complaints and maintenance requests.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <ExportComplaintMenu currentFilters={filters} />
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center gap-2 transition-colors font-medium shadow-lg shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4" />
            File Ticket
          </button>
        </div>
      </div>

      <ComplaintStats />

      <div className="mb-6 border-b border-white/10">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('all')}
            className={cn(
              "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors",
              activeTab === 'all' 
                ? "border-indigo-500 text-indigo-400"
                : "border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-300"
            )}
          >
            All Tickets
          </button>
          <button
            onClick={() => setActiveTab('my')}
            className={cn(
              "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors",
              activeTab === 'my' 
                ? "border-indigo-500 text-indigo-400"
                : "border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-300"
            )}
          >
            My Submitted Tickets
          </button>
        </nav>
      </div>

      {activeTab === 'all' ? (
        <>
          <ComplaintFilters filters={filters} setFilters={setFilters} />
          <ComplaintTable 
            complaints={allComplaintsData?.items || []} 
            isLoading={isLoadingAll} 
          />
          {/* Pagination goes here in real usage using allComplaintsData.totalPages */}
        </>
      ) : (
        <ComplaintTable 
          complaints={myComplaints || []} 
          isLoading={isLoadingMy} 
        />
      )}

      <FileComplaintModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};
