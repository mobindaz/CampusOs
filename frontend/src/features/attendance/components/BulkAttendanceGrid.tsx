import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AttendanceStatus, AttendanceType, BulkMarkAttendanceRequest, StudentAttendanceItem } from '../../../types/attendance.types';
import { Check, X, Clock, UserMinus } from 'lucide-react';
import { useBulkMarkAttendance } from '../hooks/useBulkMarkAttendance';

interface StudentData {
  id: string;
  name: string;
  rollNo: string;
}

interface BulkAttendanceGridProps {
  students: StudentData[];
  courseId: string;
  section?: string;
  date: string;
  type: AttendanceType;
  onSuccess?: () => void;
}

export const BulkAttendanceGrid: React.FC<BulkAttendanceGridProps> = ({
  students,
  courseId,
  section,
  date,
  type,
  onSuccess
}) => {
  const [attendances, setAttendances] = useState<Record<string, StudentAttendanceItem>>(
    students.reduce((acc, s) => ({
      ...acc,
      [s.id]: { studentId: s.id, status: AttendanceStatus.Present }
    }), {})
  );

  const mutation = useBulkMarkAttendance();

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendances(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], status }
    }));
  };

  const markAll = (status: AttendanceStatus) => {
    setAttendances(
      students.reduce((acc, s) => ({
        ...acc,
        [s.id]: { studentId: s.id, status }
      }), {})
    );
  };

  const handleSubmit = () => {
    const data: BulkMarkAttendanceRequest = {
      date,
      type,
      courseId,
      section,
      attendances: Object.values(attendances)
    };

    mutation.mutate(data, {
      onSuccess: () => {
        onSuccess?.();
      }
    });
  };

  const presentCount = Object.values(attendances).filter(a => a.status === AttendanceStatus.Present).length;
  const absentCount = Object.values(attendances).filter(a => a.status === AttendanceStatus.Absent).length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-[#1E293B] p-4 rounded-xl border border-slate-800">
        <div>
          <h2 className="text-lg font-semibold text-white">Class Roster</h2>
          <p className="text-sm text-slate-400">{students.length} Students</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => markAll(AttendanceStatus.Present)}
            className="px-4 py-2 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 rounded-lg text-sm font-medium transition-colors"
          >
            Mark All Present
          </button>
          <button
            onClick={() => markAll(AttendanceStatus.Absent)}
            className="px-4 py-2 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 rounded-lg text-sm font-medium transition-colors"
          >
            Mark All Absent
          </button>
        </div>
      </div>

      <div className="bg-[#1E293B] rounded-xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#0F172A] text-slate-400 text-sm">
            <tr>
              <th className="p-4 font-medium">Roll No</th>
              <th className="p-4 font-medium">Student Name</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-white">
            {students.map((student) => {
              const currentStatus = attendances[student.id]?.status;
              return (
                <tr key={student.id} className="hover:bg-slate-800/20 transition-colors">
                  <td className="p-4 text-slate-400">{student.rollNo}</td>
                  <td className="p-4 font-medium">{student.name}</td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleStatusChange(student.id, AttendanceStatus.Present)}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${
                          currentStatus === AttendanceStatus.Present 
                          ? 'bg-emerald-500 text-white' 
                          : 'bg-[#0F172A] text-slate-400 hover:bg-slate-700'
                        }`}
                        title="Present"
                      >
                        <Check size={18} />
                      </button>
                      <button
                        onClick={() => handleStatusChange(student.id, AttendanceStatus.Absent)}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${
                          currentStatus === AttendanceStatus.Absent 
                          ? 'bg-rose-500 text-white' 
                          : 'bg-[#0F172A] text-slate-400 hover:bg-slate-700'
                        }`}
                        title="Absent"
                      >
                        <X size={18} />
                      </button>
                      <button
                        onClick={() => handleStatusChange(student.id, AttendanceStatus.Late)}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${
                          currentStatus === AttendanceStatus.Late 
                          ? 'bg-amber-500 text-white' 
                          : 'bg-[#0F172A] text-slate-400 hover:bg-slate-700'
                        }`}
                        title="Late"
                      >
                        <Clock size={18} />
                      </button>
                      <button
                        onClick={() => handleStatusChange(student.id, AttendanceStatus.Excused)}
                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${
                          currentStatus === AttendanceStatus.Excused 
                          ? 'bg-purple-500 text-white' 
                          : 'bg-[#0F172A] text-slate-400 hover:bg-slate-700'
                        }`}
                        title="Excused"
                      >
                        <UserMinus size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-6 right-6 flex items-center gap-4 bg-[#172033] p-4 rounded-2xl border border-slate-700 shadow-xl"
      >
        <div className="flex items-center gap-3 px-2">
          <span className="text-emerald-500 font-medium">{presentCount} P</span>
          <span className="text-slate-600">|</span>
          <span className="text-rose-500 font-medium">{absentCount} A</span>
        </div>
        <button
          onClick={handleSubmit}
          disabled={mutation.isPending}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          {mutation.isPending ? 'Submitting...' : 'Submit Attendance'}
        </button>
      </motion.div>
    </div>
  );
};
