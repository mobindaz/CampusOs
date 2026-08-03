import React from 'react';
import { DriveTableRow } from './DriveTableRow';
import { PlacementDrive } from '../../../types/placement.types';

interface DriveTableProps {
  drives: PlacementDrive[];
  isLoading: boolean;
  onApplyClick?: (drive: PlacementDrive) => void;
}

export const DriveTable: React.FC<DriveTableProps> = ({ drives, isLoading, onApplyClick }) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-[#1E293B] h-24 rounded-xl border border-slate-800/50 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!drives?.length) {
    return (
      <div className="bg-[#1E293B] rounded-xl border border-slate-800/50 p-12 text-center">
        <p className="text-slate-400">No placement drives found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {drives.map((drive) => (
        <DriveTableRow key={drive.id} drive={drive} onApplyClick={onApplyClick} />
      ))}
    </div>
  );
};
