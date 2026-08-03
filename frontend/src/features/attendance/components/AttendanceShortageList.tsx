import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { AttendanceShortage } from '../../../types/attendance.types';

interface AttendanceShortageListProps {
  shortages: AttendanceShortage[];
  isLoading: boolean;
}

export const AttendanceShortageList: React.FC<AttendanceShortageListProps> = ({ shortages, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800 p-6">
        <div className="h-6 w-1/3 bg-slate-800 animate-pulse rounded mb-4"></div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => <div key={i} className="h-12 bg-slate-800 animate-pulse rounded"></div>)}
        </div>
      </div>
    );
  }

  if (!shortages?.length) return null;

  return (
    <div className="bg-[#1E293B] rounded-xl border border-rose-900/50 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-32 bg-rose-500/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="flex items-center space-x-2 mb-6 text-rose-500">
        <AlertTriangle size={24} />
        <h3 className="text-lg font-bold">Attendance Shortage Alerts (&lt;75%)</h3>
      </div>

      <div className="space-y-4 relative z-10">
        {shortages.map((student, idx) => (
          <motion.div 
            key={student.studentId}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center justify-between p-4 bg-[#0F172A] rounded-lg border border-slate-800"
          >
            <div>
              <p className="font-medium text-white">{student.studentName}</p>
              <p className="text-xs text-slate-400">{student.studentRollNo} • {student.courseName}</p>
            </div>
            
            <div className="text-right flex items-center space-x-4">
              <div className="w-32 hidden sm:block">
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-rose-500 rounded-full" 
                    style={{ width: `${student.percentage}%` }}
                  />
                </div>
              </div>
              <div>
                <p className="font-bold text-rose-500">{student.percentage}%</p>
                <p className="text-xs text-slate-400">{student.attendedClasses}/{student.totalClasses} classes</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
