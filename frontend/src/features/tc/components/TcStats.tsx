import React from 'react';
import { TCStats } from '../../../types/tc.types';
import { motion } from 'framer-motion';

export function TcStats({ stats }: { stats?: TCStats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard title="Total Applications" value={stats?.totalApplications || 0} color="text-indigo-400" />
      <StatCard title="In Clearance" value={stats?.inClearanceCount || 0} color="text-purple-400" />
      <StatCard title="Dues Pending" value={stats?.duesPendingCount || 0} color="text-amber-400" />
      <StatCard title="Issued & Approved" value={(stats?.approvedCount || 0) + (stats?.issuedCount || 0)} color="text-emerald-400" />
    </div>
  );
}

function StatCard({ title, value, color }: { title: string; value: number; color: string }) {
  return (
    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#1E293B] p-5 rounded-2xl border border-white/5">
      <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{title}</p>
      <h3 className={`text-3xl font-bold mt-2 ${color}`}>{value}</h3>
    </motion.div>
  );
}
