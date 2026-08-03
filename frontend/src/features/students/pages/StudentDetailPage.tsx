import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useStudent } from '../hooks/useStudent';
import { useDeleteStudent } from '../hooks/useDeleteStudent';
import { useUpdateStudentStatus } from '../hooks/useUpdateStudentStatus';
import { StudentProfile } from '../components/StudentProfile';
import { StudentStatusModal } from '../components/StudentStatusModal';
import { ConfirmDialog } from '../../../components/shared/ConfirmDialog';
// @ts-ignore
import { Button } from '../../../components/ui/Button/Button';
import { StudentStatus } from '../../../types/student.types';

export function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: student, isLoading, isError } = useStudent(id);
  const { deleteStudent, isLoading: isDeleting } = useDeleteStudent();
  const { updateStatus, isLoading: isUpdatingStatus } = useUpdateStudentStatus();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

  if (isLoading) {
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
        <Button variant="primary" onClick={() => navigate('/students')}>Back to Directory</Button>
      </div>
    );
  }

  const handleDelete = async () => {
    if (id) {
      await deleteStudent(id);
      navigate('/students');
    }
  };

  const handleStatusChange = async (studentId: string, status: StudentStatus) => {
    await updateStatus({ id: studentId, status });
    setIsStatusModalOpen(false);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto min-h-screen">
      <button 
        onClick={() => navigate('/students')}
        className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Students
      </button>

      <StudentProfile 
        student={student}
        onEdit={() => navigate(`/students/${id}/edit`)}
        onDelete={() => setIsDeleteModalOpen(true)}
        onStatusChange={() => setIsStatusModalOpen(true)}
      />

      <ConfirmDialog 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Student"
        message="Are you sure you want to delete this student record? This action cannot be undone."
        confirmLabel="Delete"
        isLoading={isDeleting}
      />

      <StudentStatusModal
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
        student={student}
        onStatusChange={handleStatusChange}
        isLoading={isUpdatingStatus}
      />
    </div>
  );
}
