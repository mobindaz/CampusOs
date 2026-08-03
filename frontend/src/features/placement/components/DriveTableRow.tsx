import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, IndianRupee, GraduationCap, ChevronRight } from 'lucide-react';
import { PlacementDrive, getDriveStatusColor, DRIVE_STATUS_LABELS } from '../../../types/placement.types';
import { Link } from 'react-router-dom';

interface DriveTableRowProps {
  drive: PlacementDrive;
  onApplyClick?: (drive: PlacementDrive) => void;
}

export const DriveTableRow: React.FC<DriveTableRowProps> = ({ drive, onApplyClick }) => {
  const statusColor = getDriveStatusColor(drive.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-[#1E293B] rounded-xl border border-slate-800/50 p-5 hover:border-indigo-500/50 transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
    >
      <div className="md:col-span-4 flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-[#0F172A] border border-slate-700 flex items-center justify-center overflow-hidden shrink-0">
          {drive.company.logoUrl ? (
            <img src={drive.company.logoUrl} alt={drive.company.name} className="w-full h-full object-cover" />
          ) : (
            <Building2 className="w-6 h-6 text-slate-500" />
          )}
        </div>
        <div>
          <h4 className="text-white font-semibold text-lg">{drive.jobRole}</h4>
          <p className="text-slate-400 text-sm">{drive.company.name}</p>
        </div>
      </div>

      <div className="md:col-span-5 grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center text-slate-300 text-sm gap-2">
            <IndianRupee className="w-4 h-4 text-emerald-400" />
            <span className="font-medium text-emerald-400">{drive.ctcLpa} LPA</span>
          </div>
          <div className="flex items-center text-slate-400 text-xs gap-2">
            <GraduationCap className="w-4 h-4" />
            <span>Min CGPA: {drive.minCgpa}</span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center text-slate-300 text-sm gap-2">
            <Calendar className="w-4 h-4 text-indigo-400" />
            <span>{new Date(drive.driveDate).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center text-slate-400 text-xs gap-2">
            <span>Deadline: {new Date(drive.registrationDeadline).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="md:col-span-3 flex items-center justify-end gap-3">
        <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${statusColor}`}>
          {DRIVE_STATUS_LABELS[drive.status]}
        </span>
        {onApplyClick && drive.status === 2 && (
          <button
            onClick={() => onApplyClick(drive)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Apply
          </button>
        )}
        <Link 
          to={`/placement/drives/${drive.id}`}
          className="p-2 text-slate-400 hover:text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors border border-slate-700"
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>
    </motion.div>
  );
};
