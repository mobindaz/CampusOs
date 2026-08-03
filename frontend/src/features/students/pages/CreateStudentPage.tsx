import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { StudentForm } from '../components/StudentForm';
import { useCreateStudent } from '../hooks/useCreateStudent';
import { CreateStudentFormValues } from '../schemas/student.schema';

export function CreateStudentPage() {
  const navigate = useNavigate();
  const { createStudent, isLoading } = useCreateStudent();

  const handleSubmit = async (data: CreateStudentFormValues) => {
    try {
      const result = await createStudent(data);
      if (result.data.success && result.data.data.id) {
        navigate(`/students/${result.data.data.id}`);
      }
    } catch (e) {
      // Error handled by hook
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto min-h-screen">
      <button 
        onClick={() => navigate('/students')}
        className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Students
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Enroll New Student</h1>
        <p className="text-gray-400 text-sm">Fill in the complete details to onboard a new student to the platform.</p>
      </div>

      <StudentForm 
        mode="create"
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  );
}
