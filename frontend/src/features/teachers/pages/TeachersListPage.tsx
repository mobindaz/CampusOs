import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Filter } from 'lucide-react';
import { useTeachers } from '../hooks/useTeachers';
import { useDeleteTeacher } from '../hooks/useDeleteTeacher';
import { TeacherTable } from '../components/TeacherTable';
import { TeacherStats } from '../components/TeacherStats';
import { TeacherFilters } from '../components/TeacherFilters';
import { ExportTeacherMenu } from '../components/ExportTeacherMenu';
import { TeacherStatusModal } from '../components/TeacherStatusModal';
import { TeacherListItem, TeachersQueryParams } from '../../../types/teacher.types';

export const TeachersListPage: React.FC = () => {
  const navigate = useNavigate();
  const [params, setParams] = useState<TeachersQueryParams>({ pageNumber: 1, pageSize: 10 });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [statusModalTeacher, setStatusModalTeacher] = useState<TeacherListItem | null>(null);

  const { data, isLoading } = useTeachers(params);
  const deleteMutation = useDeleteTeacher();

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen bg-[#0F172A]">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Teachers Directory</h1>
          <p className="text-slate-400 mt-1">Manage faculty members, viewing their academic and employment details.</p>
        </div>
        <div className="flex items-center gap-3">
          <ExportTeacherMenu currentParams={params} />
          <button 
            onClick={() => navigate('/teachers/new')}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
          >
            <Plus size={18} />
            Add Teacher
          </button>
        </div>
      </div>

      <TeacherStats />

      <div className="bg-[#1E293B] border border-slate-700 rounded-xl p-4 mb-6 flex items-center justify-between gap-4 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, email or code..." 
            className="w-full bg-[#0F172A] border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            value={params.searchTerm || ''}
            onChange={(e) => setParams({ ...params, searchTerm: e.target.value, pageNumber: 1 })}
          />
        </div>
        <button 
          onClick={() => setIsFilterOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors"
        >
          <Filter size={18} />
          Filters
          {(params.status || params.departmentId || params.designation) && (
            <span className="w-2 h-2 rounded-full bg-indigo-500 absolute top-2 right-2" />
          )}
        </button>
      </div>

      <TeacherTable 
        teachers={data?.items || []} 
        isLoading={isLoading} 
        onDelete={handleDelete}
        onChangeStatus={setStatusModalTeacher}
      />

      <TeacherFilters 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)} 
        filters={params}
        setFilters={(newFilters) => setParams({ ...params, ...newFilters, pageNumber: 1 })}
      />

      <TeacherStatusModal 
        teacher={statusModalTeacher} 
        isOpen={!!statusModalTeacher} 
        onClose={() => setStatusModalTeacher(null)} 
      />
    </div>
  );
};
