import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTeacher } from '../hooks/useTeacher';
import { useUpdateTeacher } from '../hooks/useUpdateTeacher';
import { TeacherForm } from '../components/TeacherForm';

export const EditTeacherPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: teacher, isLoading } = useTeacher(id!);
  const { mutate, isPending } = useUpdateTeacher();

  const handleSubmit = (data: any) => {
    if (id) {
      mutate({ id, data }, {
        onSuccess: () => navigate(`/teachers/${id}`),
      });
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 max-w-4xl mx-auto min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen bg-[#0F172A]">
      <button 
        onClick={() => navigate(`/teachers/${id}`)}
        className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Profile
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Edit Faculty Profile</h1>
        <p className="text-slate-400 mt-1">Update details for {teacher?.firstName} {teacher?.lastName}.</p>
      </div>

      {teacher && (
        <TeacherForm 
          initialData={teacher} 
          isEdit 
          onSubmit={handleSubmit} 
          isPending={isPending} 
        />
      )}
    </div>
  );
};
