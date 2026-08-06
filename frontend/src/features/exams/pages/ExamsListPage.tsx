import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { ExamStats } from '../components/ExamStats';
import { ExamFilters } from '../components/ExamFilters';
import { ExamTable } from '../components/ExamTable';
import { ExamFormModal } from '../components/ExamFormModal';
import { BulkMarksEntryGrid } from '../components/BulkMarksEntryGrid';
import { ExportExamMenu } from '../components/ExportExamMenu';
import { ConfirmDialog } from '../../../components/shared/ConfirmDialog';
import { Pagination } from '../../../components/shared/Pagination';
import { useExams } from '../hooks/useExams';
import { useDeleteExam } from '../hooks/useDeleteExam';
import { usePublishResults } from '../hooks/usePublishResults';
import { ExamListItem, ExamsQueryParams, ExamDetail } from '../../../types/exam.types';

export const ExamsListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'marks'>('schedule');
  const [filters, setFilters] = useState<ExamsQueryParams>({
    pageNumber: 1,
    pageSize: 10,
  });

  const { data: examsData, isLoading } = useExams(filters);
  const deleteMutation = useDeleteExam();
  const publishMutation = usePublishResults();

  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [examToEdit, setExamToEdit] = useState<ExamListItem | null>(null);
  
  const [examToDelete, setExamToDelete] = useState<ExamListItem | null>(null);
  const [examToPublish, setExamToPublish] = useState<ExamListItem | null>(null);

  // Marks Entry state
  const [activeExamForMarks, setActiveExamForMarks] = useState<ExamListItem | null>(null);

  const handleFilterChange = (newFilters: Partial<ExamsQueryParams>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, pageNumber: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, pageNumber: page }));
  };

  // Handlers for row actions
  const handleEdit = (exam: ExamListItem) => {
    setExamToEdit(exam);
    setIsFormOpen(true);
  };

  const handleEnterMarks = (exam: ExamListItem) => {
    setActiveExamForMarks(exam);
    setActiveTab('marks');
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setExamToEdit(null);
  };

  const confirmDelete = async () => {
    if (examToDelete) {
      await deleteMutation.mutateAsync(examToDelete.id);
      setExamToDelete(null);
    }
  };

  const confirmPublish = async () => {
    if (examToPublish) {
      await publishMutation.mutateAsync(examToPublish.id);
      setExamToPublish(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-200 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Examinations</h1>
            <p className="text-slate-400 mt-1">Manage exam schedules, results, and student performance.</p>
          </div>
          
          <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-700">
            <span>Hall Tickets & Roll Slips</span>
          </button>
          <button className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-700">
            <span>Question Paper Bank</span>
          </button>
          {activeTab === 'schedule' && <ExportExamMenu filters={filters} />}
          <button
            onClick={() => {
              setExamToEdit(null);
              setIsFormOpen(true);
            }}
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <Plus size={18} />
            <span>Schedule Exam</span>
          </button>
        </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'schedule' ? (
            <motion.div
              key="schedule"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <ExamStats />
              
              <div className="bg-[#1E293B] rounded-xl border border-slate-700/50 overflow-hidden">
                <div className="p-4 border-b border-slate-700/50">
                  <ExamFilters filters={filters} onFilterChange={handleFilterChange} />
                </div>
                
                <ExamTable
                  exams={examsData?.items || []}
                  isLoading={isLoading}
                  onEdit={handleEdit}
                  onDelete={setExamToDelete}
                  onEnterMarks={handleEnterMarks}
                  onPublish={setExamToPublish}
                />
                
                {examsData && examsData.totalPages > 1 && (
                  <div className="p-4 border-t border-slate-700/50">
                    <Pagination
                      currentPage={examsData.pageNumber}
                      totalPages={examsData.totalPages}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="marks"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="h-[calc(100vh-180px)]"
            >
              {activeExamForMarks ? (
                <BulkMarksEntryGrid
                  // Converting ListItem to Detail for the component - in real app, might need to fetch full detail first
                  exam={activeExamForMarks as ExamDetail}
                  initialStudents={[]} // Should be fetched based on enrolled students
                  onBack={() => {
                    setActiveExamForMarks(null);
                    setActiveTab('schedule');
                  }}
                />
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400">
                  Select an exam from the schedule to enter marks.
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modals */}
        <ExamFormModal
          isOpen={isFormOpen}
          onClose={closeForm}
          examToEdit={examToEdit}
        />

        <ConfirmDialog
          isOpen={!!examToDelete}
          onClose={() => setExamToDelete(null)}
          onConfirm={confirmDelete}
          title="Delete Exam"
          message={`Are you sure you want to delete "${examToDelete?.title}"? This action cannot be undone.`}
          confirmText="Delete"
          confirmVariant="danger"
        />

        <ConfirmDialog
          isOpen={!!examToPublish}
          onClose={() => setExamToPublish(null)}
          onConfirm={confirmPublish}
          title="Publish Results"
          message={`Are you sure you want to publish results for "${examToPublish?.title}"? Students will be able to view their marks.`}
          confirmText="Publish"
        />

      </div>
    </div>
  );
};
