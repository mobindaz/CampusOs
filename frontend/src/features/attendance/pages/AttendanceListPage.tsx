import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, FileText, Plus } from 'lucide-react';
import { AttendanceStats } from '../components/AttendanceStats';
import { AttendanceFilters } from '../components/AttendanceFilters';
import { AttendanceTable } from '../components/AttendanceTable';
import { AttendanceShortageList } from '../components/AttendanceShortageList';
import { ExportAttendanceMenu } from '../components/ExportAttendanceMenu';
import { Pagination } from '../../../components/shared/Pagination';
import { useAttendanceRecords } from '../hooks/useAttendanceRecords';
import { useAttendanceStats } from '../hooks/useAttendanceStats';
import { useAttendanceShortage } from '../hooks/useAttendanceShortage';
import { AttendanceQueryParams } from '../../../types/attendance.types';

export const AttendanceListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'logs' | 'mark'>('logs');
  const [filters, setFilters] = useState<AttendanceQueryParams>({
    pageNumber: 1,
    pageSize: 10
  });

  const { data: recordsData, isLoading: isLoadingRecords } = useAttendanceRecords(filters);
  const { data: statsData, isLoading: isLoadingStats } = useAttendanceStats(filters);
  const { data: shortageData, isLoading: isLoadingShortage } = useAttendanceShortage({}); // Usually global or filtered by course

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Attendance Management</h1>
          <p className="text-slate-400 text-sm mt-1">Track and manage student attendance</p>
        </div>

        <div className="flex items-center space-x-3">
          {activeTab === 'logs' && <ExportAttendanceMenu params={filters} />}
          <Link
            to="/attendance/mark"
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <Plus size={18} />
            <span>Mark Attendance</span>
          </Link>
        </div>
      </div>

      <div className="flex space-x-1 bg-[#1E293B] p-1 rounded-xl w-max border border-slate-800 overflow-x-auto">
        <button
          onClick={() => setActiveTab('logs')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'logs' ? 'bg-[#0F172A] text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileText size={16} />
          <span>Logs & Reports</span>
        </button>
        <button
          onClick={() => setActiveTab('mark')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'mark' ? 'bg-[#0F172A] text-indigo-400 shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ClipboardList size={16} />
          <span>Department / Semester / Subject / Faculty Matrix</span>
        </button>
      </div>

      {activeTab === 'logs' && (
        <div className="space-y-6">
          <AttendanceStats stats={statsData as any} isLoading={isLoadingStats} />
          
          <AttendanceShortageList shortages={shortageData || []} isLoading={isLoadingShortage} />

          <AttendanceFilters filters={filters} onChange={setFilters} />

          <AttendanceTable records={recordsData?.items || []} isLoading={isLoadingRecords} />
          
          {recordsData && recordsData.totalPages > 1 && (
            <Pagination
              currentPage={recordsData.pageNumber}
              totalPages={recordsData.totalPages}
              onPageChange={(page) => setFilters({ ...filters, pageNumber: page })}
            />
          )}
        </div>
      )}
    </div>
  );
};
