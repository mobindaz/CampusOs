import React from 'react';
import { DepartmentPerformance } from '../../../types/reports.types';
import { motion } from 'framer-motion';

interface Props {
  data: DepartmentPerformance[] | undefined;
  isLoading: boolean;
}

export const DepartmentPerformanceChart: React.FC<Props> = ({ data, isLoading }) => {
  if (isLoading || !data) return <div className="h-96 bg-[#1E293B] rounded-xl animate-pulse" />;

  return (
    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-6 overflow-x-auto">
      <h3 className="text-lg font-semibold text-white mb-6">Department Performance</h3>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="py-4 px-4 text-sm font-medium text-slate-400">Department</th>
            <th className="py-4 px-4 text-sm font-medium text-slate-400">Students</th>
            <th className="py-4 px-4 text-sm font-medium text-slate-400">Attendance</th>
            <th className="py-4 px-4 text-sm font-medium text-slate-400">Pass %</th>
            <th className="py-4 px-4 text-sm font-medium text-slate-400">Placement %</th>
          </tr>
        </thead>
        <tbody>
          {data.map((dept, i) => (
            <motion.tr 
              key={dept.departmentId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border-b border-slate-700/50 hover:bg-slate-800/50"
            >
              <td className="py-4 px-4">
                <p className="text-white font-medium">{dept.departmentName}</p>
                <p className="text-xs text-slate-500">{dept.departmentCode}</p>
              </td>
              <td className="py-4 px-4 text-slate-300">{dept.studentCount}</td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${dept.averageAttendance}%` }} />
                  </div>
                  <span className="text-xs text-slate-300">{dept.averageAttendance}%</span>
                </div>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${dept.passPercentage}%` }} />
                  </div>
                  <span className="text-xs text-slate-300">{dept.passPercentage}%</span>
                </div>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: `${dept.placementRate}%` }} />
                  </div>
                  <span className="text-xs text-slate-300">{dept.placementRate}%</span>
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
