import React from 'react';
import { TcStats as StatsType } from '../../../types/tc.types';
import { motion } from 'framer-motion';

export function TcStats({ stats }: { stats: StatsType }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <StatCard title="Total Apps" value={stats?.totalApplications || 0} />
      <StatCard title="Pending" value={stats?.pendingApplications || 0} />
      <StatCard title="Approved" value={stats?.approvedApplications || 0} />
      <StatCard title="Avg Days" value={stats?.averageProcessingDays || 0} />
    </div>
  );
}

function StatCard({ title, value }: { title: string, value: number }) {
  return (
    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#1E293B] p-4 rounded-xl border border-gray-700">
      <p className="text-gray-400 text-sm">{title}</p>
      <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
    </motion.div>
  );
}
