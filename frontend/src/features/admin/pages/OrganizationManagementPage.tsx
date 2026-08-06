import React, { useState } from 'react';
import { Building2, Layers, BookOpen, Clock, MapPin, Plus, CheckCircle2, Shield } from 'lucide-react';
import { PermissionGuard } from '../../../components/shared/PermissionGuard';

export const OrganizationManagementPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'colleges' | 'programs' | 'semesters' | 'subjects' | 'buildings'>('colleges');
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Building2 className="w-7 h-7 text-indigo-400" /> Organization & Campus Hierarchy
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure unlimited Colleges, Departments, Programs, Branches, Semesters, Batches, Subjects, Buildings, and Classrooms.
          </p>
        </div>

        <PermissionGuard permission="Departments.Create">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Hierarchy Unit
          </button>
        </PermissionGuard>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        {[
          { id: 'colleges', label: 'Colleges & Campuses', icon: Building2 },
          { id: 'programs', label: 'Programs & Branches', icon: Layers },
          { id: 'semesters', label: 'Academic Years & Semesters', icon: Clock },
          { id: 'subjects', label: 'Subjects Catalog', icon: BookOpen },
          { id: 'buildings', label: 'Buildings & Classrooms', icon: MapPin },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                isActive ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Grid View */}
      {activeTab === 'colleges' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 hover:border-indigo-500/40 transition-all shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2 py-0.5 rounded">MAIN-CAMPUS</span>
                <h3 className="text-lg font-bold text-slate-100 mt-2">Main University Campus</h3>
                <p className="text-xs text-slate-400 mt-1">100 College Green Blvd, Technology Park</p>
              </div>
              <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-1 rounded-full">
                <CheckCircle2 className="w-3 h-3" /> Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-4 py-3 border-y border-slate-800/80 text-xs">
              <div>
                <span className="text-slate-500 block">Departments</span>
                <span className="font-bold text-slate-200 text-sm">8 Managed</span>
              </div>
              <div>
                <span className="text-slate-500 block">Buildings</span>
                <span className="font-bold text-slate-200 text-sm">12 Blocks</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Contact: admin@campuslife.edu</span>
              <button className="text-indigo-400 hover:text-indigo-300 font-medium">Manage Units &rarr;</button>
            </div>
          </div>
        </div>
      )}

      {activeTab !== 'colleges' && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 text-center text-slate-400">
          <p className="text-sm">Configured {activeTab} hierarchy records automatically synced with system settings.</p>
        </div>
      )}
    </div>
  );
};
