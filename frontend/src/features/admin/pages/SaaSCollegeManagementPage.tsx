import React, { useState } from 'react';
import { Building2, Plus, CheckCircle2, AlertCircle, Users, GraduationCap, ShieldCheck, Database, Layers } from 'lucide-react';
import { PermissionGuard } from '../../../components/shared/PermissionGuard';

export const SaaSCollegeManagementPage: React.FC = () => {
  const [colleges, setColleges] = useState([
    { id: '11111111-1111-1111-1111-111111111111', name: 'Main University Campus', code: 'MAIN-CAMPUS', email: 'admin@campuslife.edu', studentsCount: 1250, teachersCount: 68, deptsCount: 8, isActive: true },
    { id: '22222222-2222-2222-2222-222222222222', name: 'North Engineering College', code: 'NORTH-ENG', email: 'principal@northeng.edu', studentsCount: 840, teachersCount: 45, deptsCount: 5, isActive: true },
    { id: '33333333-3333-3333-3333-333333333333', name: 'West School of Business', code: 'WEST-SOB', email: 'dean@westsob.edu', studentsCount: 420, teachersCount: 24, deptsCount: 3, isActive: true },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [activeCollegeId, setActiveCollegeId] = useState(colleges[0].id);

  const switchCollege = (id: string) => {
    setActiveCollegeId(id);
    localStorage.setItem('active_college_id', id);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Building2 className="w-7 h-7 text-indigo-400" /> Multi-Tenant SaaS College Management
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Onboard new College tenants, switch active campus isolation, view tenant analytics, and manage subscriptions.
          </p>
        </div>

        <PermissionGuard permission="Admin.Settings">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/20 transition-all"
          >
            <Plus className="w-4 h-4" /> Onboard New College
          </button>
        </PermissionGuard>
      </div>

      {/* College Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {colleges.map((college) => {
          const isSelected = activeCollegeId === college.id;
          return (
            <div
              key={college.id}
              className={`p-6 rounded-2xl border transition-all shadow-lg ${
                isSelected
                  ? 'bg-gradient-to-b from-indigo-950/40 via-slate-900 to-slate-900 border-indigo-500/60 shadow-indigo-500/10'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2 py-0.5 rounded font-bold">
                    {college.code}
                  </span>
                  <h3 className="text-lg font-bold text-slate-100 mt-2">{college.name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{college.email}</p>
                </div>
                {college.isActive ? (
                  <span className="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Active
                  </span>
                ) : (
                  <span className="text-xs text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2.5 py-1 rounded-full font-medium inline-flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Suspended
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 my-5 py-3 border-y border-slate-800/80 text-center">
                <div>
                  <span className="text-[11px] text-slate-500 block uppercase font-medium">Students</span>
                  <span className="font-bold text-slate-200 text-sm">{college.studentsCount}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block uppercase font-medium">Teachers</span>
                  <span className="font-bold text-slate-200 text-sm">{college.teachersCount}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block uppercase font-medium">Depts</span>
                  <span className="font-bold text-slate-200 text-sm">{college.deptsCount}</span>
                </div>
              </div>

              <button
                onClick={() => switchCollege(college.id)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                {isSelected ? <CheckCircle2 className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
                {isSelected ? 'Active Campus Scope' : 'Switch to this Tenant'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
