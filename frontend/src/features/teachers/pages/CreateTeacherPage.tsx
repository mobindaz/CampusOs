import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCreateTeacher } from '../hooks/useCreateTeacher';
import { TeacherForm } from '../components/TeacherForm';

export const CreateTeacherPage: React.FC = () => {
  const navigate = useNavigate();
  const { mutate, isPending } = useCreateTeacher();

  const handleSubmit = (data: any) => {
    mutate(data, {
      onSuccess: () => navigate('/teachers'),
    });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen bg-[#0F172A]">
      <button 
        onClick={() => navigate('/teachers')}
        className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Directory
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Onboard New Faculty</h1>
        <p className="text-slate-400 mt-1">Add a new teacher to the college system by filling out their details below.</p>
      </div>

      <TeacherForm onSubmit={handleSubmit} isPending={isPending} />
    </div>
  );
};
