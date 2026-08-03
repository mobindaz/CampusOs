import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, LayoutGrid, BookOpen } from 'lucide-react';
import { DepartmentStats } from '../components/DepartmentStats';
import { DepartmentFilters } from '../components/DepartmentFilters';
import { DepartmentTable } from '../components/DepartmentTable';
import { ProgramsTable } from '../components/ProgramsTable';
import { DepartmentModal } from '../components/DepartmentModal';
import { ProgramModal } from '../components/ProgramModal';
import { ExportDepartmentMenu } from '../components/ExportDepartmentMenu';
import { useDepartments } from '../hooks/useDepartments';
import { useCoursePrograms } from '../hooks/useCoursePrograms';
import { useCreateDepartment } from '../hooks/useCreateDepartment';
import { useUpdateDepartment } from '../hooks/useUpdateDepartment';
import { useDeleteDepartment } from '../hooks/useDeleteDepartment';
import { useCreateProgram } from '../hooks/useCreateProgram';
import { useUpdateProgram } from '../hooks/useUpdateProgram';
import { Department, DepartmentStatus, CourseProgram, DepartmentsQueryParams } from '../../../types/department.types';

export const DepartmentsListPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'departments' | 'programs'>('departments');
  
  // Department State & Hooks
  const [deptParams, setDeptParams] = useState<DepartmentsQueryParams>({});
  const { data: deptData, isLoading: isLoadingDepts } = useDepartments(deptParams);
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);
  
  const createDeptMutation = useCreateDepartment();
  const updateDeptMutation = useUpdateDepartment();
  const deleteDeptMutation = useDeleteDepartment();

  // Program State & Hooks
  const [progParams, setProgParams] = useState<DepartmentsQueryParams>({});
  const { data: progData, isLoading: isLoadingProgs } = useCoursePrograms(progParams);
  const [isProgModalOpen, setIsProgModalOpen] = useState(false);
  const [editingProg, setEditingProg] = useState<CourseProgram | null>(null);

  const createProgMutation = useCreateProgram();
  const updateProgMutation = useUpdateProgram();

  // Department Handlers
  const handleEditDept = (dept: Department) => {
    setEditingDept(dept);
    setIsDeptModalOpen(true);
  };

  const handleCreateDept = () => {
    setEditingDept(null);
    setIsDeptModalOpen(true);
  };

  const handleSubmitDept = async (data: any) => {
    if (editingDept) {
      await updateDeptMutation.mutateAsync({ id: editingDept.id, data });
    } else {
      await createDeptMutation.mutateAsync(data);
    }
    setIsDeptModalOpen(false);
  };

  const handleDeleteDept = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      await deleteDeptMutation.mutateAsync(id);
    }
  };

  // Program Handlers
  const handleEditProg = (prog: CourseProgram) => {
    setEditingProg(prog);
    setIsProgModalOpen(true);
  };

  const handleCreateProg = () => {
    setEditingProg(null);
    setIsProgModalOpen(true);
  };

  const handleSubmitProg = async (data: any) => {
    if (editingProg) {
      await updateProgMutation.mutateAsync({ id: editingProg.id, data });
    } else {
      await createProgMutation.mutateAsync(data);
    }
    setIsProgModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Academics</h1>
            <p className="text-slate-400 mt-1">Manage university departments and academic programs.</p>
          </div>
          <div className="flex items-center gap-3">
            <ExportDepartmentMenu currentParams={activeTab === 'departments' ? deptParams : progParams} />
            {activeTab === 'departments' ? (
              <button
                onClick={handleCreateDept}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Add Department
              </button>
            ) : (
              <button
                onClick={handleCreateProg}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Add Program
              </button>
            )}
          </div>
        </div>

        <DepartmentStats />

        {/* Tabs */}
        <div className="flex space-x-1 border-b border-slate-800">
          <button
            onClick={() => setActiveTab('departments')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'departments'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-700'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Academic Departments
          </button>
          <button
            onClick={() => setActiveTab('programs')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'programs'
                ? 'border-cyan-500 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Course Programs
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'departments' ? (
            <div className="space-y-6">
              <DepartmentFilters
                searchTerm={deptParams.searchTerm || ''}
                onSearchChange={(v) => setDeptParams((prev) => ({ ...prev, searchTerm: v }))}
                statusFilter={deptParams.status}
                onStatusChange={(s) => setDeptParams((prev) => ({ ...prev, status: s }))}
              />
              <DepartmentTable
                departments={deptData?.items || []}
                isLoading={isLoadingDepts}
                onEdit={handleEditDept}
                onDelete={handleDeleteDept}
                onView={(id) => navigate(`/departments/${id}`)}
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                 {/* Basic search for programs could go here, omitting for brevity */}
              </div>
              <ProgramsTable
                programs={progData?.items || []}
                isLoading={isLoadingProgs}
                onEdit={handleEditProg}
              />
            </div>
          )}
        </div>

        {/* Modals */}
        <DepartmentModal
          isOpen={isDeptModalOpen}
          onClose={() => setIsDeptModalOpen(false)}
          department={editingDept}
          onSubmit={handleSubmitDept}
          isLoading={createDeptMutation.isPending || updateDeptMutation.isPending}
        />

        <ProgramModal
          isOpen={isProgModalOpen}
          onClose={() => setIsProgModalOpen(false)}
          program={editingProg}
          onSubmit={handleSubmitProg}
          isLoading={createProgMutation.isPending || updateProgMutation.isPending}
        />

      </div>
    </div>
  );
};
