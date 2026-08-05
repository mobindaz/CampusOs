import React from 'react';
import { Modal } from '../../../components/shared/Modal';
import { useStudentReportCard } from '../hooks/useStudentReportCard';
import { Printer, GraduationCap } from 'lucide-react';
import { GRADE_LABELS } from '../../../types/exam.types';

interface StudentReportCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentId: string | null;
  academicYear?: string;
}

export const StudentReportCardModal: React.FC<StudentReportCardModalProps> = ({
  isOpen,
  onClose,
  studentId,
  academicYear,
}) => {
  const { data: reportCard, isLoading } = useStudentReportCard(studentId!, academicYear);

  if (!isOpen || !studentId) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Academic Transcript" size="xl">
      {isLoading ? (
        <div className="p-8 flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
        </div>
      ) : reportCard ? (
        <div className="bg-white text-slate-900 p-8 rounded-lg" id="printable-transcript">
          {/* Header */}
          <div className="text-center border-b-2 border-slate-800 pb-6 mb-6">
            <div className="flex justify-center mb-4">
              <GraduationCap className="w-12 h-12 text-slate-800" />
            </div>
            <h1 className="text-2xl font-bold uppercase tracking-wider">Campus Life University</h1>
            <p className="text-slate-600 mt-1">Official Academic Transcript</p>
          </div>

          {/* Student Info */}
          <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
            <div>
              <p><span className="font-semibold">Name:</span> {reportCard.studentName}</p>
              <p><span className="font-semibold">Roll Number:</span> {reportCard.studentRollNumber}</p>
              <p><span className="font-semibold">Program:</span> {reportCard.program}</p>
            </div>
            <div className="text-right">
              <p><span className="font-semibold">Semester:</span> {reportCard.semester}</p>
              <p><span className="font-semibold">Academic Year:</span> {reportCard.academicYear}</p>
              <p><span className="font-semibold">Date of Issue:</span> {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Grades Table */}
          <table className="w-full text-left text-sm mb-8 border-collapse">
            <thead>
              <tr className="bg-slate-100 border-y border-slate-300">
                <th className="py-2 px-3 font-semibold">Course Code</th>
                <th className="py-2 px-3 font-semibold">Course Name</th>
                <th className="py-2 px-3 font-semibold text-center">Credits</th>
                <th className="py-2 px-3 font-semibold text-center">Marks</th>
                <th className="py-2 px-3 font-semibold text-center">Grade</th>
                <th className="py-2 px-3 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {reportCard.results.map((result: any, idx: number) => (
                <tr key={idx} className="border-b border-slate-200">
                  <td className="py-2 px-3">{result.courseCode}</td>
                  <td className="py-2 px-3">{result.courseName}</td>
                  <td className="py-2 px-3 text-center">{result.credits}</td>
                  <td className="py-2 px-3 text-center">{result.marksObtained}/{result.totalMarks}</td>
                  <td className="py-2 px-3 text-center font-bold">{GRADE_LABELS[result.grade]}</td>
                  <td className="py-2 px-3 text-center">
                    {result.isPassed ? 'PASS' : 'FAIL'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Summary */}
          <div className="flex justify-end mb-8">
            <div className="bg-slate-50 p-4 rounded border border-slate-200 w-64">
              <div className="flex justify-between mb-2">
                <span className="font-semibold">Total Credits:</span>
                <span>{reportCard.totalCredits}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold">Term GPA:</span>
                <span>{reportCard.gpa.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-300 pt-2 mt-2">
                <span className="font-bold">CGPA:</span>
                <span className="font-bold">{reportCard.cgpa.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8 mt-16 pt-8 border-t border-slate-300 text-center text-sm">
            <div>
              <div className="border-b border-slate-400 w-48 mx-auto mb-2"></div>
              <p>Prepared By</p>
            </div>
            <div>
              <div className="border-b border-slate-400 w-48 mx-auto mb-2"></div>
              <p>Controller of Examinations</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 text-center text-slate-400">Failed to load report card.</div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mt-6 border-t border-slate-700/50 pt-4">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700"
        >
          Close
        </button>
        <button
          onClick={() => window.print()}
          className="flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
          disabled={!reportCard}
        >
          <Printer className="w-4 h-4 mr-2" />
          Print Transcript
        </button>
      </div>
    </Modal>
  );
};
