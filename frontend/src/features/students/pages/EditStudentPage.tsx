import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { StudentForm } from '../components/StudentForm';
import { useStudent } from '../hooks/useStudent';
import { useUpdateStudent } from '../hooks/useUpdateStudent';
import { CreateStudentFormValues } from '../schemas/student.schema';

export function EditStudentPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: student, isLoading: isLoadingStudent, isError } = useStudent(id);
  const { updateStudent, isLoading: isUpdating } = useUpdateStudent();

  const handleSubmit = async (data: CreateStudentFormValues) => {
    if (id) {
      try {
        await updateStudent({ id, data });
        navigate(`/students/${id}`);
      } catch (e) {
        // Error handled by hook
      }
    }
  };

  if (isLoadingStudent) {
    return (
      <div className="p-8 flex justify-center items-center h-full min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (isError || !student) {
    return (
      <div className="p-8 text-center min-h-screen">
        <h2 className="text-2xl font-bold text-white mb-4">Student Not Found</h2>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto min-h-screen">
      <button 
        onClick={() => navigate(`/students/${id}`)}
        className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Profile
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">Edit Student Details</h1>
        <p className="text-gray-400 text-sm">Update information for {student.firstName} {student.lastName}</p>
      </div>

      <StudentForm 
        mode="edit"
        defaultValues={student}
        onSubmit={handleSubmit}
        isLoading={isUpdating}
      />
    </div>
  );
}
