import React from 'react';
import { AttendanceHeatmap } from '../../../types/reports.types';
import { motion } from 'framer-motion';

interface Props {
  data: AttendanceHeatmap | undefined;
  isLoading: boolean;
}

const getHeatmapColor = (percentage: number) => {
  if (percentage >= 90) return 'bg-emerald-500';
  if (percentage >= 75) return 'bg-green-500';
  if (percentage >= 60) return 'bg-amber-500';
  return 'bg-rose-500';
};

export const AttendanceHeatmapChart: React.FC<Props> = ({ data, isLoading }) => {
  if (isLoading || !data) return <div className="h-80 bg-[#1E293B] rounded-xl animate-pulse" />;

  return (
    <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Attendance Heatmap</h3>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">{data.averageAttendancePercentage}%</p>
          <p className="text-xs text-slate-400">Average Attendance</p>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-xs text-slate-400 py-2">{day}</div>
        ))}
        {data.dailyHeatmap.map((cell, i) => (
          <motion.div
            key={cell.date}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.01 }}
            title={`${cell.date}: ${cell.valuePercentage}% (${cell.totalStudentsMarked} students)`}
            className={`aspect-square rounded-md ${getHeatmapColor(cell.valuePercentage)} opacity-80 hover:opacity-100 cursor-pointer transition-opacity`}
          />
        ))}
      </div>
      <div className="flex items-center gap-4 mt-6 text-xs text-slate-400 justify-center">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 rounded bg-rose-500" />
          <div className="w-4 h-4 rounded bg-amber-500" />
          <div className="w-4 h-4 rounded bg-green-500" />
          <div className="w-4 h-4 rounded bg-emerald-500" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
};
