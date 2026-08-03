import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Building2 } from 'lucide-react';
import { PlacementStats } from '../components/PlacementStats';
import { DriveFilters } from '../components/DriveFilters';
import { DriveTable } from '../components/DriveTable';
import { ApplicationsTable } from '../components/ApplicationsTable';
import { CompanyModal } from '../components/CompanyModal';
import { DriveFormModal } from '../components/DriveFormModal';
import { ExportPlacementMenu } from '../components/ExportPlacementMenu';
import { ApplyDriveModal } from '../components/ApplyDriveModal';
import { UpdateStatusModal } from '../components/UpdateStatusModal';
import { usePlacementDrives } from '../hooks/usePlacementDrives';
import { usePlacementApplications } from '../hooks/usePlacementApplications';
import { useCompanies } from '../hooks/useCompanies';
import { PlacementDrivesQueryParams, PlacementDrive, StudentPlacementApplication, COMPANY_TIER_LABELS } from '../../../types/placement.types';

export const PlacementListPage = () => {
  const [activeTab, setActiveTab] = useState<'drives' | 'applications' | 'companies'>('drives');
  const [driveFilters, setDriveFilters] = useState<PlacementDrivesQueryParams>({});
  
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [isDriveFormModalOpen, setIsDriveFormModalOpen] = useState(false);
  const [selectedDriveToApply, setSelectedDriveToApply] = useState<PlacementDrive | null>(null);
  const [selectedAppToUpdate, setSelectedAppToUpdate] = useState<StudentPlacementApplication | null>(null);

  const { data: drivesData, isLoading: drivesLoading } = usePlacementDrives(driveFilters);
  const { data: applicationsData, isLoading: applicationsLoading } = usePlacementApplications({});
  const { data: companies, isLoading: companiesLoading } = useCompanies();

  return (
    <div className="min-h-screen bg-[#0F172A] p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Placement Cell</h1>
            <p className="text-slate-400 mt-1">Manage campus drives, applications, and partner companies</p>
          </div>
          <div className="flex items-center gap-3">
            <ExportPlacementMenu />
            {activeTab === 'drives' && (
              <button onClick={() => setIsDriveFormModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors text-sm font-medium shadow-lg shadow-indigo-500/20">
                <Plus className="w-4 h-4" /> New Drive
              </button>
            )}
            {activeTab === 'companies' && (
              <button onClick={() => setIsCompanyModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors text-sm font-medium shadow-lg shadow-indigo-500/20">
                <Plus className="w-4 h-4" /> Add Company
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-slate-800">
          {[
            { id: 'drives', label: 'Campus Drives' },
            { id: 'applications', label: 'Student Applications' },
            { id: 'companies', label: 'Partner Companies' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === tab.id ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'drives' && (
            <div className="space-y-6">
              <PlacementStats />
              <DriveFilters filters={driveFilters} onChange={setDriveFilters} />
              <DriveTable 
                drives={drivesData?.items || []} 
                isLoading={drivesLoading} 
                onApplyClick={(drive) => setSelectedDriveToApply(drive)} 
              />
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="space-y-6">
              <ApplicationsTable 
                applications={applicationsData?.items || []} 
                isLoading={applicationsLoading} 
                onUpdateStatus={(app) => setSelectedAppToUpdate(app)}
              />
            </div>
          )}

          {activeTab === 'companies' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companiesLoading ? (
                [1, 2, 3].map(i => <div key={i} className="h-40 bg-[#1E293B] rounded-xl border border-slate-800/50 animate-pulse" />)
              ) : companies?.length ? (
                companies.map(company => (
                  <div key={company.id} className="bg-[#1E293B] rounded-xl border border-slate-800/50 p-6 flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-xl bg-[#0F172A] border border-slate-700 flex items-center justify-center mb-4 overflow-hidden">
                      {company.logoUrl ? (
                        <img src={company.logoUrl} alt={company.name} className="w-full h-full object-cover" />
                      ) : (
                        <Building2 className="w-8 h-8 text-slate-500" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1">{company.name}</h3>
                    <p className="text-slate-400 text-sm mb-3">{company.industry}</p>
                    <span className="px-2.5 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-full border border-slate-700">
                      {COMPANY_TIER_LABELS[company.tier]}
                    </span>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-slate-400 bg-[#1E293B] rounded-xl border border-slate-800/50">
                  No partner companies found.
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Modals */}
      <CompanyModal isOpen={isCompanyModalOpen} onClose={() => setIsCompanyModalOpen(false)} />
      <DriveFormModal isOpen={isDriveFormModalOpen} onClose={() => setIsDriveFormModalOpen(false)} />
      <ApplyDriveModal isOpen={!!selectedDriveToApply} onClose={() => setSelectedDriveToApply(null)} drive={selectedDriveToApply} />
      <UpdateStatusModal isOpen={!!selectedAppToUpdate} onClose={() => setSelectedAppToUpdate(null)} application={selectedAppToUpdate} />
    </div>
  );
};
