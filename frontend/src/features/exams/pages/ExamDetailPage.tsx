import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useExam } from '../hooks/useExam';
import { ArrowLeft, Calendar, MapPin, Clock, Users } from 'lucide-react';
import { Badge } from '../../../components/shared/Badge';
import { EXAM_TYPE_LABELS, EXAM_STATUS_LABELS, getExamStatusColor } from '../../../types/exam.types';
import { formatDate, formatTime } from '../../../lib/helpers/dateHelpers';

export const ExamDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: exam, isLoading, isError } = useExam(id || '');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0F172A] p-6 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (isError || !exam) {
    return (
      <div className="min-h-screen bg-[#0F172A] p-6 text-center text-slate-400">
        <p>Failed to load exam details.</p>
        <button onClick={() => navigate('/exams')} className="mt-4 text-indigo-400 hover:underline">
          Go back to exams
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/exams')}
            className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{exam.title}</h1>
              <Badge className={getExamStatusColor(exam.status)}>
                {EXAM_STATUS_LABELS[exam.status]}
              </Badge>
              <span className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded-md">
                {EXAM_TYPE_LABELS[exam.type]}
              </span>
            </div>
            <p className="text-slate-400 mt-1">
              {exam.courseCode} - {exam.courseName} | {exam.departmentName}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Details Card */}
          <div className="lg:col-span-1 bg-[#1E293B] border border-slate-700/50 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Exam Details</h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-indigo-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-400">Date</p>
                  <p className="text-slate-200 font-medium">{formatDate(exam.date)}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-400">Time</p>
                  <p className="text-slate-200 font-medium">
                    {formatTime(exam.startTime)} - {formatTime(exam.endTime)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-400">Venue</p>
                  <p className="text-slate-200 font-medium">{exam.venue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-amber-400 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-400">Invigilator</p>
                  <p className="text-slate-200 font-medium">{exam.invigilatorName || 'Not assigned'}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700/50">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <p className="text-xs text-slate-400 mb-1">Total Marks</p>
                  <p className="text-xl font-bold text-slate-200">{exam.totalMarks}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <p className="text-xs text-slate-400 mb-1">Passing Marks</p>
                  <p className="text-xl font-bold text-slate-200">{exam.passingMarks}</p>
                </div>
              </div>
            </div>

            {exam.instructions && (
              <div className="mt-6 pt-6 border-t border-slate-700/50">
                <h3 className="text-sm font-medium text-slate-300 mb-2">Instructions</h3>
                <p className="text-sm text-slate-400 whitespace-pre-wrap">{exam.instructions}</p>
              </div>
            )}
          </div>

          {/* Results/Stats Area */}
          <div className="lg:col-span-2 bg-[#1E293B] border border-slate-700/50 rounded-xl p-6 flex items-center justify-center min-h-[400px]">
             {/* In a complete app, this would show charts, grade distribution, or the results table if published */}
             <div className="text-center text-slate-400">
               <p>Detailed performance analytics will appear here after results are processed.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
