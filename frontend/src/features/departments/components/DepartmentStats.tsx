import React from 'react';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, Users, UsersRound } from 'lucide-react';
import { useDepartmentStats } from '../hooks/useDepartmentStats';

export const DepartmentStats: React.FC = () => {
  const { data: stats, isLoading } = useDepartmentStats();

  const metrics = [
    {
      title: 'Total Departments',
      value: stats?.totalDepartments ?? 0,
      icon: <Building2 className="w-6 h-6 text-indigo-400" />,
      color: 'bg-indigo-500/10',
    },
    {
      title: 'Academic Programs',
      value: stats?.totalPrograms ?? 0,
      icon: <GraduationCap className="w-6 h-6 text-cyan-400" />,
      color: 'bg-cyan-500/10',
    },
    {
      title: 'Total Faculty',
      value: stats?.totalFaculty ?? 0,
      icon: <UsersRound className="w-6 h-6 text-purple-400" />,
      color: 'bg-purple-500/10',
    },
    {
      title: 'Students Enrolled',
      value: stats?.totalStudents ?? 0,
      icon: <Users className="w-6 h-6 text-orange-400" />,
      color: 'bg-orange-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics.map((metric, idx) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-[#1E293B] rounded-xl p-6 border border-slate-800 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 font-medium">{metric.title}</p>
              {isLoading ? (
                <div className="h-8 w-16 bg-slate-800 rounded mt-2 animate-pulse" />
              ) : (
                <h3 className="text-2xl font-bold text-white mt-1">
                  {metric.value.toLocaleString()}
                </h3>
              )}
            </div>
            <div className={`p-3 rounded-lg ${metric.color}`}>
              {metric.icon}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
