import React from 'react';
import { ExecutiveDashboard } from '../../../types/reports.types';
import { Users, GraduationCap, DollarSign, Activity, Briefcase, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../../lib/cn';

interface ExecutiveKpiGridProps {
  data: ExecutiveDashboard | undefined;
  isLoading: boolean;
}

const KpiCard = ({ title, value, icon: Icon, colorClass, delay }: { title: string, value: string | number, icon: any, colorClass: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-[#1E293B] border border-slate-700 p-6 rounded-xl relative overflow-hidden group"
  >
    <div className={cn("absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 transition-transform group-hover:scale-110 blur-xl", colorClass)} />
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-white">{value}</h3>
      </div>
      <div className={cn("p-3 rounded-lg bg-opacity-20 backdrop-blur-sm", colorClass, colorClass.replace('bg-', 'text-'))}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  </motion.div>
);

export const ExecutiveKpiGrid: React.FC<ExecutiveKpiGridProps> = ({ data, isLoading }) => {
  if (isLoading || !data) {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
      {[...Array(6)].map((_, i) => <div key={i} className="h-32 bg-[#1E293B] rounded-xl border border-slate-700" />)}
    </div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <KpiCard title="Total Students" value={data.totalStudents.toLocaleString()} icon={GraduationCap} colorClass="bg-indigo-500" delay={0.1} />
      <KpiCard title="Total Faculty" value={data.totalTeachers.toLocaleString()} icon={Users} colorClass="bg-cyan-500" delay={0.2} />
      <KpiCard title="Revenue Collected" value={`₹${data.totalRevenue.toLocaleString()}`} icon={DollarSign} colorClass="bg-emerald-500" delay={0.3} />
      <KpiCard title="Avg Attendance" value={`${data.averageAttendanceRate}%`} icon={Activity} colorClass="bg-blue-500" delay={0.4} />
      <KpiCard title="Placement Rate" value={`${data.overallPlacementRate}%`} icon={Briefcase} colorClass="bg-purple-500" delay={0.5} />
      <KpiCard title="Open Complaints" value={data.totalOpenComplaints.toLocaleString()} icon={AlertCircle} colorClass="bg-rose-500" delay={0.6} />
    </div>
  );
};
