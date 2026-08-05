import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BulkAttendanceGrid } from '../components/BulkAttendanceGrid';
import { AttendanceType } from '../../../types/attendance.types';
import { Select } from '../../../components/shared/Select';
import { formatDate } from '../../../lib/helpers/dateHelpers';

// Mock data for demonstration - in real app, fetch students based on selected course/section
const MOCK_STUDENTS = [
  { id: '1', name: 'Alice Smith', rollNo: 'CS-001' },
  { id: '2', name: 'Bob Johnson', rollNo: 'CS-002' },
  { id: '3', name: 'Charlie Brown', rollNo: 'CS-003' },
  { id: '4', name: 'Diana Prince', rollNo: 'CS-004' },
  { id: '5', name: 'Evan Wright', rollNo: 'CS-005' },
];

export const MarkAttendancePage: React.FC = () => {
  const navigate = useNavigate();
  const [courseId, setCourseId] = useState('course-1');
  const [type, setType] = useState<AttendanceType>(AttendanceType.ClassLecture);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [isGridVisible, setIsGridVisible] = useState(false);

  const handleStart = () => {
    setIsGridVisible(true);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] pb-24">
      <div className="bg-[#1E293B] border-b border-slate-800 px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">Mark Class Attendance</h1>
            <p className="text-sm text-slate-400">Select course and date to begin</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {!isGridVisible ? (
          <div className="bg-[#1E293B] rounded-xl border border-slate-800 p-6 max-w-2xl mx-auto mt-10">
            <h2 className="text-lg font-semibold text-white mb-6">Setup Session</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Course</label>
                <Select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  options={[
                    { value: 'course-1', label: 'CS101 - Intro to Computer Science' },
                    { value: 'course-2', label: 'CS201 - Data Structures' }
                  ]}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Session Type</label>
                <Select
                  value={type.toString()}
                  onChange={(e) => setType(Number(e.target.value))}
                  options={[
                    { value: AttendanceType.ClassLecture.toString(), label: 'Class Lecture' },
                    { value: AttendanceType.LabSession.toString(), label: 'Lab Session' },
                    { value: AttendanceType.Exam.toString(), label: 'Exam' }
                  ]}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                onClick={handleStart}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition-colors mt-6"
              >
                Fetch Roster & Start
              </button>
            </div>
          </div>
        ) : (
          <BulkAttendanceGrid
            students={MOCK_STUDENTS}
            courseId={courseId}
            date={date}
            type={type}
            onSuccess={() => navigate('/attendance')}
          />
        )}
      </div>
    </div>
  );
};
