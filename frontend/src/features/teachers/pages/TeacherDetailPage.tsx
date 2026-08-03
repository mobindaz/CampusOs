import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTeacher } from '../hooks/useTeacher';
import { TeacherProfile } from '../components/TeacherProfile';

export const TeacherDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: teacher, isLoading, error } = useTeacher(id!);

  if (isLoading) {
    return (
      <div className="p-6 max-w-7xl mx-auto min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error || !teacher) {
    return (
      <div className="p-6 max-w-7xl mx-auto min-h-screen bg-[#0F172A] flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Teacher Not Found</h2>
        <p className="text-slate-400 mb-6">The teacher profile you are looking for does not exist or an error occurred.</p>
        <button 
          onClick={() => navigate('/teachers')}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
        >
          Back to Teachers
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen bg-[#0F172A]">
      <button 
        onClick={() => navigate('/teachers')}
        className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Directory
      </button>

      <TeacherProfile teacher={teacher} />
    </div>
  );
};
