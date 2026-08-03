import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, CheckSquare, Trash2, ShieldAlert, Filter as FilterIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useStudents } from '../hooks/useStudents';
import { useStudentStats } from '../hooks/useStudentStats';
import { useDeleteStudent } from '../hooks/useDeleteStudent';
import { useExportStudents } from '../hooks/useExportStudents';
import { useUpdateStudentStatus } from '../hooks/useUpdateStudentStatus';
import { StudentsQueryParams, StudentListItem, StudentStatus } from '../../../types/student.types';

import { StudentTable } from '../components/StudentTable';
import { StudentStats } from '../components/StudentStats';
import { StudentFilters } from '../components/StudentFilters';
import { ExportMenu } from '../components/ExportMenu';
import { StudentStatusModal } from '../components/StudentStatusModal';

import { SearchInput } from '../../../components/shared/SearchInput';
import { Pagination } from '../../../components/shared/Pagination';
import { ConfirmDialog } from '../../../components/shared/ConfirmDialog';
import { Badge } from '../../../components/shared/Badge';
// @ts-ignore
import { Button } from '../../../components/ui/Button/Button';

export function StudentsListPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State from URL
  const [filters, setFilters] = useState<StudentsQueryParams>(() => {
    const params = Object.fromEntries(searchParams.entries());
    return {
      pageNumber: Number(params.pageNumber) || 1,
      pageSize: Number(params.pageSize) || 10,
      searchTerm: params.searchTerm || '',
      status: params.status ? Number(params.status) : undefined,
      gender: params.gender ? Number(params.gender) : undefined,
      semester: params.semester ? Number(params.semester) : undefined,
    };
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [studentToDelete, setStudentToDelete] = useState<string | null>(null);
  const [studentToChangeStatus, setStudentToChangeStatus] = useState<StudentListItem | null>(null);

  // Queries & Mutations
  const { data: listData, isLoading: isListLoading } = useStudents(filters);
  const { data: statsData, isLoading: isStatsLoading } = useStudentStats();
  const { deleteStudent, isLoading: isDeleting } = useDeleteStudent();
  const { exportStudents, isExporting } = useExportStudents();
  const { updateStatus, isLoading: isUpdatingStatus } = useUpdateStudentStatus();

  // Sync URL
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.set(key, String(value));
      }
    });
    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams]);

  const handleFilterChange = (newFilters: StudentsQueryParams) => setFilters(newFilters);
  const handleResetFilters = () => setFilters({ pageNumber: 1, pageSize: 10 });
  
  const handlePageChange = (pageNumber: number) => setFilters(prev => ({ ...prev, pageNumber }));
  const handlePageSizeChange = (pageSize: number) => setFilters(prev => ({ ...prev, pageSize, pageNumber: 1 }));
  const handleSearch = (searchTerm: string) => setFilters(prev => ({ ...prev, searchTerm, pageNumber: 1 }));

  const handleDeleteConfirm = async () => {
    if (studentToDelete) {
      await deleteStudent(studentToDelete);
      setStudentToDelete(null);
      setSelectedIds(prev => prev.filter(id => id !== studentToDelete));
    }
  };

  const handleStatusUpdate = async (id: string, status: StudentStatus) => {
    await updateStatus({ id, status });
    setStudentToChangeStatus(null);
  };

  const students = listData?.items || [];
  const activeFilterCount = Object.keys(filters).filter(k => k !== 'pageNumber' && k !== 'pageSize' && k !== 'searchTerm' && filters[k as keyof StudentsQueryParams] !== undefined).length;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Students</h1>
          <p className="text-gray-400 text-sm">Manage student records, enrollments, and academic progress.</p>
        </div>
        <div className="flex items-center space-x-3">
          <ExportMenu onExport={(format) => exportStudents({ ...filters, format })} isExporting={isExporting} filterCount={listData?.totalCount || 0} />
          <Button variant="primary" onClick={() => navigate('/students/new')} className="flex items-center">
            <Plus className="w-4 h-4 mr-2" /> Enroll Student
          </Button>
        </div>
      </div>

      <StudentStats stats={statsData} isLoading={isStatsLoading} />

      {/* Toolbar */}
      <div className="bg-[#1E293B] border border-white/10 rounded-t-xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:w-96">
          <SearchInput value={filters.searchTerm || ''} onChange={handleSearch} placeholder="Search by name, email, or enrollment no..." />
        </div>
        
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <Button variant="secondary" onClick={() => setIsFilterOpen(true)} className="flex items-center w-full md:w-auto">
            <FilterIcon className="w-4 h-4 mr-2" /> Filters
            {activeFilterCount > 0 && (
              <span className="ml-2 bg-indigo-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <div className="bg-[#1E293B] border-x border-white/10 px-4 py-2 flex flex-wrap gap-2 items-center">
          <span className="text-xs text-gray-500 mr-2">Active Filters:</span>
          {filters.status && <Badge variant="custom" className="bg-indigo-500/10 text-indigo-400">Status</Badge>}
          {filters.semester && <Badge variant="custom" className="bg-indigo-500/10 text-indigo-400">Semester: {filters.semester}</Badge>}
          {filters.gender && <Badge variant="custom" className="bg-indigo-500/10 text-indigo-400">Gender</Badge>}
          <button onClick={handleResetFilters} className="text-xs text-gray-400 hover:text-white underline ml-auto">Clear all</button>
        </div>
      )}

      {/* Table */}
      <div className="bg-[#1E293B] border border-white/10 rounded-b-xl overflow-hidden shadow-xl">
        <StudentTable 
          students={students}
          isLoading={isListLoading}
          onView={(id) => navigate(`/students/${id}`)}
          onEdit={(id) => navigate(`/students/${id}/edit`)}
          onDelete={(id) => setStudentToDelete(id)}
          onStatusChange={setStudentToChangeStatus}
          selectedIds={selectedIds}
          onSelectAll={(checked) => setSelectedIds(checked ? students.map(s => s.id) : [])}
          onSelectRow={(id, checked) => setSelectedIds(prev => checked ? [...prev, id] : prev.filter(x => x !== id))}
        />
        
        {listData && listData.totalPages > 1 && (
          <Pagination 
            currentPage={listData.pageNumber}
            totalPages={listData.totalPages}
            totalCount={listData.totalCount}
            pageSize={listData.pageSize}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </div>

      {/* Bulk Actions Floating Bar */}
      <AnimatePresence>
        {selectedIds.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 border border-white/20 shadow-2xl rounded-2xl p-4 flex items-center space-x-6 z-30"
          >
            <div className="flex items-center text-white font-medium">
              <CheckSquare className="w-5 h-5 text-indigo-500 mr-3" />
              {selectedIds.length} Selected
            </div>
            <div className="h-6 w-px bg-white/20"></div>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" className="text-gray-300 hover:text-white">Change Status</Button>
              <Button variant="danger" className="bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white">Delete Selected</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <StudentFilters 
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onFiltersChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      <ConfirmDialog 
        isOpen={!!studentToDelete}
        onClose={() => setStudentToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Student"
        message="Are you sure you want to delete this student record? This action cannot be undone and will remove all associated data."
        confirmLabel="Delete"
        isLoading={isDeleting}
      />

      <StudentStatusModal
        isOpen={!!studentToChangeStatus}
        onClose={() => setStudentToChangeStatus(null)}
        student={studentToChangeStatus}
        onStatusChange={handleStatusUpdate}
        isLoading={isUpdatingStatus}
      />
    </div>
  );
}
