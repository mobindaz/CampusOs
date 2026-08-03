import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Mail, Building, Users } from 'lucide-react';
import { useDepartment } from '../hooks/useDepartment';
import { useCoursePrograms } from '../hooks/useCoursePrograms';
import { ProgramsTable } from '../components/ProgramsTable';
import { ProgramModal } from '../components/ProgramModal';
import { useCreateProgram } from '../hooks/useCreateProgram';
import { useUpdateProgram } from '../hooks/useUpdateProgram';
import { CourseProgram } from '../../../types/department.types';

export const DepartmentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: department, isLoading: isLoadingDept } = useDepartment(id || '');
  const { data: programsData, isLoading: isLoadingProgs } = useCoursePrograms({ searchTerm: department?.name }); // Simplified filter for demo
  
  const [isProgModalOpen, setIsProgModalOpen] = useState(false);
  const [editingProg, setEditingProg] = useState<CourseProgram | null>(null);
  
  const createProgMutation = useCreateProgram();
  const updateProgMutation = useUpdateProgram();

  const handleEditProg = (prog: CourseProgram) => {
    setEditingProg(prog);
    setIsProgModalOpen(true);
  };

  const handleSubmitProg = async (data: any) => {
    if (editingProg) {
      await updateProgMutation.mutateAsync({ id: editingProg.id, data });
    } else {
      await createProgMutation.mutateAsync({ ...data, departmentId: id });
    }
    setIsProgModalOpen(false);
  };

  if (isLoadingDept) {
    return (
      <div className="min-h-screen bg-[#0F172A] p-8 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!department) {
    return (
      <div className="min-h-screen bg-[#0F172A] p-8 flex flex-col items-center justify-center text-slate-400">
        <p className="text-xl mb-4">Department not found.</p>
        <button onClick={() => navigate('/departments')} className="text-indigo-400 hover:underline">
          Return to Departments List
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <button
          onClick={() => navigate('/departments')}
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Academics
        </button>

        {/* Hero Section */}
        <div className="bg-[#1E293B] rounded-2xl p-8 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 flex flex-col md:flex-row gap-8 justify-between">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-xs font-bold rounded-md tracking-wider">
                  {department.code}
                </span>
                <h1 className="text-3xl font-bold text-white">{department.name}</h1>
              </div>
              <p className="text-slate-400 text-lg leading-relaxed">
                {department.description || 'No description available for this department.'}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  {department.building}, Room {department.roomNumber}
                </div>
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-slate-500" />
                  {department.totalPrograms} Programs Offered
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-500" />
                  {department.totalFaculty} Faculty Members
                </div>
              </div>
            </div>

            {/* HOD Card */}
            <div className="bg-[#0F172A]/50 rounded-xl p-6 border border-slate-700/50 min-w-[300px]">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Head of Department</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-lg font-bold text-slate-300">
                  {department.hodName.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-white">{department.hodName}</div>
                  <div className="text-sm text-slate-400">Department Head</div>
                </div>
              </div>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <a href={`mailto:${department.hodEmail}`} className="hover:text-indigo-400 transition-colors">
                    {department.hodEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-500" />
                  {department.hodPhone}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Programs List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Programs Offered</h2>
            <button
              onClick={() => {
                setEditingProg(null);
                setIsProgModalOpen(true);
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Add Program
            </button>
          </div>
          <ProgramsTable
            programs={programsData?.items || []}
            isLoading={isLoadingProgs}
            onEdit={handleEditProg}
          />
        </div>

        <ProgramModal
          isOpen={isProgModalOpen}
          onClose={() => setIsProgModalOpen(false)}
          program={editingProg}
          onSubmit={handleSubmitProg}
          isLoading={createProgMutation.isPending || updateProgMutation.isPending}
          defaultDepartmentId={department.id}
        />

      </div>
    </div>
  );
};
