import React, { useState } from 'react';
import { useExecutiveDashboard } from '../hooks/useExecutiveDashboard';
import { TimePeriod } from '../../../types/reports.types';
import { ExecutiveKpiGrid } from '../components/ExecutiveKpiGrid';
import { AnalyticsFilters } from '../components/AnalyticsFilters';
import { ExportReportMenu } from '../components/ExportReportMenu';
import { UserActivityWidget } from '../components/UserActivityWidget';
import { FeatureUsageWidget } from '../components/FeatureUsageWidget';
import { AttendanceHeatmapChart } from '../components/AttendanceHeatmapChart';
import { DepartmentPerformanceChart } from '../components/DepartmentPerformanceChart';
import { RevenueAnalyticsWidget } from '../components/RevenueAnalyticsWidget';
import { ComplaintsAnalyticsWidget } from '../components/ComplaintsAnalyticsWidget';
import { DomainAnalyticsTabs } from '../components/DomainAnalyticsTabs';
import { LayoutDashboard, Users, GraduationCap, DollarSign, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ReportsDashboardPage = () => {
  const [filters, setFilters] = useState<any>({ timePeriod: TimePeriod.ThisMonth });
  const [activeTab, setActiveTab] = useState(0);

  const { data, isLoading } = useExecutiveDashboard(filters);

  const tabs = [
    { id: 0, label: 'Overview', icon: LayoutDashboard },
    { id: 1, label: 'User Engagement', icon: Users },
    { id: 2, label: 'Academic & Attendance', icon: GraduationCap },
    { id: 3, label: 'Finance & Operations', icon: DollarSign },
    { id: 4, label: 'Campus Services', icon: Briefcase },
  ];

  const [selectedPersona, setSelectedPersona] = useState<'SuperAdmin' | 'Principal' | 'HOD' | 'Teacher' | 'Student' | 'Parent' | 'DepartmentAdmin'>('SuperAdmin');

  return (
    <div className="min-h-screen bg-[#0F172A] p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">Enterprise Analytics & Dashboards</h1>
          <p className="text-slate-400 mt-1 text-sm">Real-time statistics, department-wise analytics, widgets, and KPI metrics.</p>
        </div>
        <ExportReportMenu currentFilters={filters} />
      </div>

      {/* Role Persona Dashboard Switcher */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-wrap gap-2 items-center justify-between shadow-lg">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Dashboard View:</span>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'SuperAdmin', label: 'Super Admin' },
            { id: 'Principal', label: 'Principal' },
            { id: 'HOD', label: 'HOD Scope' },
            { id: 'Teacher', label: 'Teacher' },
            { id: 'Student', label: 'Student Portal' },
            { id: 'Parent', label: 'Parent Portal' },
            { id: 'DepartmentAdmin', label: 'Department Admin' },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPersona(p.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedPersona === p.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <AnalyticsFilters filters={filters} setFilters={setFilters} />

      <div className="flex overflow-x-auto border-b border-slate-700 no-scrollbar gap-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 transition-colors whitespace-nowrap text-sm font-medium ${
                isActive ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white hover:border-slate-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {activeTab === 0 && (
            <>
              <ExecutiveKpiGrid data={data} isLoading={isLoading} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AttendanceHeatmapChart data={data?.attendance} isLoading={isLoading} />
                <ComplaintsAnalyticsWidget data={data?.complaints} isLoading={isLoading} />
              </div>
              <DepartmentPerformanceChart data={data?.departmentPerformance} isLoading={isLoading} />
            </>
          )}
          {activeTab === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <UserActivityWidget data={data?.userActivity} isLoading={isLoading} />
              </div>
              <div>
                <FeatureUsageWidget data={data?.userActivity} isLoading={isLoading} />
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <>
              <AttendanceHeatmapChart data={data?.attendance} isLoading={isLoading} />
              <DepartmentPerformanceChart data={data?.departmentPerformance} isLoading={isLoading} />
            </>
          )}
          {activeTab === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RevenueAnalyticsWidget data={data?.revenue} isLoading={isLoading} />
              <ComplaintsAnalyticsWidget data={data?.complaints} isLoading={isLoading} />
            </div>
          )}
          {activeTab === 4 && (
            <DomainAnalyticsTabs 
              libraryData={data?.library} 
              placementData={data?.placement} 
              transportData={data?.transport} 
              isLoading={isLoading} 
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
