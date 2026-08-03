import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExamDetail, StudentMarkItem } from '../../../types/exam.types';
import { Badge } from '../../../components/shared/Badge';
import { Save, AlertCircle } from 'lucide-react';
import { useBulkEnterMarks } from '../hooks/useBulkEnterMarks';

interface BulkMarksEntryGridProps {
  exam: ExamDetail;
  initialStudents: StudentMarkItem[];
  onBack: () => void;
}

export const BulkMarksEntryGrid: React.FC<BulkMarksEntryGridProps> = ({
  exam,
  initialStudents,
  onBack,
}) => {
  const [students, setStudents] = useState<StudentMarkItem[]>(initialStudents);
  const bulkEnterMutation = useBulkEnterMarks();

  const handleMarkChange = (studentId: string, value: string) => {
    const numValue = value === '' ? 0 : Number(value);
    
    if (numValue > exam.totalMarks) return; // Prevent exceeding max

    setStudents((prev) =>
      prev.map((s) =>
        s.studentId === studentId ? { ...s, marksObtained: numValue } : s
      )
    );
  };

  const calculateGrade = (marks: number, total: number) => {
    const percentage = (marks / total) * 100;
    if (percentage >= 90) return { grade: 'A+', color: 'bg-emerald-500/20 text-emerald-400' };
    if (percentage >= 80) return { grade: 'A', color: 'bg-emerald-500/20 text-emerald-400' };
    if (percentage >= 70) return { grade: 'B+', color: 'bg-blue-500/20 text-blue-400' };
    if (percentage >= 60) return { grade: 'B', color: 'bg-blue-500/20 text-blue-400' };
    if (percentage >= 50) return { grade: 'C', color: 'bg-amber-500/20 text-amber-400' };
    if (percentage >= 40) return { grade: 'D', color: 'bg-orange-500/20 text-orange-400' };
    return { grade: 'F', color: 'bg-rose-500/20 text-rose-400' };
  };

  const handleSave = async () => {
    try {
      await bulkEnterMutation.mutateAsync({
        examId: exam.id,
        data: {
          marks: students.map(s => ({
            studentId: s.studentId,
            marksObtained: s.marksObtained,
            remarks: s.remarks,
          }))
        }
      });
      onBack();
    } catch (error) {
      console.error('Failed to save marks', error);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0F172A] p-6">
      <div className="flex items-center justify-between mb-6 bg-[#1E293B] p-4 rounded-xl border border-slate-700/50">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Marks Entry: {exam.title}</h2>
          <p className="text-slate-400 text-sm mt-1">
            {exam.courseCode} - {exam.courseName} | Max Marks: {exam.totalMarks} | Passing: {exam.passingMarks}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={bulkEnterMutation.isPending}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4 mr-2" />
            {bulkEnterMutation.isPending ? 'Saving...' : 'Save Marks'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-[#1E293B] border border-slate-700/50 rounded-xl relative">
        <table className="w-full text-left relative">
          <thead className="bg-slate-800/50 border-b border-slate-700/50 sticky top-0 z-10 backdrop-blur-md">
            <tr>
              <th className="py-3 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider w-1/4">Student</th>
              <th className="py-3 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider w-1/4">Roll Number</th>
              <th className="py-3 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider w-1/6">Marks</th>
              <th className="py-3 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider w-1/6">Grade</th>
              <th className="py-3 px-6 text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const { grade, color } = calculateGrade(student.marksObtained, exam.totalMarks);
              const isPassed = student.marksObtained >= exam.passingMarks;

              return (
                <tr key={student.studentId} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                  <td className="py-3 px-6 font-medium text-slate-200">{student.studentName}</td>
                  <td className="py-3 px-6 text-slate-400">{student.studentRollNumber}</td>
                  <td className="py-3 px-6">
                    <input
                      type="number"
                      min="0"
                      max={exam.totalMarks}
                      value={student.marksObtained.toString()}
                      onChange={(e) => handleMarkChange(student.studentId, e.target.value)}
                      className="w-24 bg-[#0F172A] border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    />
                  </td>
                  <td className="py-3 px-6">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${color}`}>
                      {grade}
                    </span>
                  </td>
                  <td className="py-3 px-6">
                    {isPassed ? (
                      <span className="text-emerald-400 text-sm font-medium flex items-center">
                        Pass
                      </span>
                    ) : (
                      <span className="text-rose-400 text-sm font-medium flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Fail
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
