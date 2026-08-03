import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, MapPin, Calendar, Users, GraduationCap, IndianRupee } from 'lucide-react';
import { usePlacementDrive } from '../hooks/usePlacementDrive';
import { usePlacementApplications } from '../hooks/usePlacementApplications';
import { DRIVE_STATUS_LABELS, getDriveStatusColor } from '../../../types/placement.types';
import { ApplicationsTable } from '../components/ApplicationsTable';

export const PlacementDriveDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: drive, isLoading: isDriveLoading } = usePlacementDrive(id!);
  const { data: applications, isLoading: isAppsLoading } = usePlacementApplications({ driveId: id });

  if (isDriveLoading) {
    return <div className="min-h-screen bg-[#0F172A] p-8 flex justify-center"><div className="animate-pulse w-16 h-16 bg-indigo-500/20 rounded-full" /></div>;
  }

  if (!drive) {
    return <div className="min-h-screen bg-[#0F172A] p-8 text-white text-center">Drive not found.</div>;
  }

  return (
    <div className="min-h-screen bg-[#0F172A] p-6 lg:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <Link to="/placement" className="inline-flex items-center text-sm text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Placements
        </Link>

        {/* Header Section */}
        <div className="bg-[#1E293B] rounded-2xl border border-slate-800/50 p-6 lg:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6">
            <span className={`px-3 py-1.5 text-sm font-medium rounded-full border ${getDriveStatusColor(drive.status)}`}>
              {DRIVE_STATUS_LABELS[drive.status]}
            </span>
          </div>

          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-[#0F172A] border border-slate-700 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
              {drive.company.logoUrl ? (
                <img src={drive.company.logoUrl} alt={drive.company.name} className="w-full h-full object-cover" />
              ) : (
                <Building2 className="w-10 h-10 text-slate-500" />
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{drive.jobRole}</h1>
              <p className="text-lg text-slate-400">{drive.company.name}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <IndianRupee className="w-4 h-4" /> <span className="text-sm">Package</span>
              </div>
              <p className="text-xl font-semibold text-emerald-400">{drive.ctcLpa} LPA</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <GraduationCap className="w-4 h-4" /> <span className="text-sm">Min CGPA</span>
              </div>
              <p className="text-xl font-semibold text-white">{drive.minCgpa}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <Calendar className="w-4 h-4" /> <span className="text-sm">Drive Date</span>
              </div>
              <p className="text-lg font-medium text-white">{new Date(drive.driveDate).toLocaleDateString()}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <MapPin className="w-4 h-4" /> <span className="text-sm">Location</span>
              </div>
              <p className="text-lg font-medium text-white">{drive.location}</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold text-white mb-3">Job Description</h3>
            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{drive.description}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0F172A] p-5 rounded-xl border border-slate-800">
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Eligibility Criteria</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex justify-between"><span>Branches Allowed</span> <span className="font-medium">{drive.allowedBranches.join(', ')}</span></li>
                <li className="flex justify-between"><span>Minimum CGPA</span> <span className="font-medium">{drive.minCgpa}</span></li>
                <li className="flex justify-between"><span>Backlogs Allowed</span> <span className="font-medium">{drive.backlogsAllowed}</span></li>
                {drive.min10thPercentage && <li className="flex justify-between"><span>10th Percentage</span> <span className="font-medium">{drive.min10thPercentage}%</span></li>}
                {drive.min12thPercentage && <li className="flex justify-between"><span>12th Percentage</span> <span className="font-medium">{drive.min12thPercentage}%</span></li>}
              </ul>
            </div>
            
            <div className="bg-[#0F172A] p-5 rounded-xl border border-slate-800">
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Company Contact</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex flex-col"><span className="text-slate-500 text-xs">Contact Person</span> <span>{drive.company.contactPerson}</span></li>
                <li className="flex flex-col"><span className="text-slate-500 text-xs">Email</span> <a href={`mailto:${drive.company.contactEmail}`} className="text-indigo-400 hover:underline">{drive.company.contactEmail}</a></li>
                <li className="flex flex-col"><span className="text-slate-500 text-xs">Phone</span> <span>{drive.company.contactPhone}</span></li>
                {drive.company.websiteUrl && <li className="flex flex-col"><span className="text-slate-500 text-xs">Website</span> <a href={drive.company.websiteUrl} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">{drive.company.websiteUrl}</a></li>}
              </ul>
            </div>
          </div>
        </div>

        {/* Applied Students Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-bold text-white">Applied Students ({applications?.totalCount || 0})</h2>
          </div>
          <ApplicationsTable applications={applications?.items || []} isLoading={isAppsLoading} />
        </div>

      </div>
    </div>
  );
};
