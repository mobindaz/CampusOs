import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Trash2, ShieldAlert, MapPin, Phone, Mail, BookOpen, User, Users } from 'lucide-react';
import { StudentDetail, STATUS_LABELS, StudentStatus, getStatusColor } from '../../../types/student.types';
import { AvatarInitials } from './AvatarInitials';
import { Badge } from '../../../components/shared/Badge';
import { formatDate } from '../../../lib/helpers/dateHelpers';
// @ts-ignore
import { Button } from '../../../components/ui/Button/Button';

interface StudentProfileProps {
  student: StudentDetail;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (status: StudentStatus) => void;
}

export function StudentProfile({ student, onEdit, onDelete, onStatusChange }: StudentProfileProps) {
  const [activeTab, setActiveTab] = useState<'personal' | 'academic' | 'address' | 'guardian'>('personal');

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'academic', label: 'Academic Details', icon: BookOpen },
    { id: 'address', label: 'Address', icon: MapPin },
    { id: 'guardian', label: 'Guardian Info', icon: Users },
  ] as const;

  const InfoRow = ({ label, value }: { label: string; value?: string | number | null }) => (
    <div className="flex flex-col py-3 border-b border-white/5 last:border-0">
      <span className="text-xs text-gray-500 uppercase tracking-wider">{label}</span>
      <span className="text-sm font-medium text-white mt-1">{value || '-'}</span>
    </div>
  );

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 md:p-8 mb-6 shadow-xl flex flex-col md:flex-row items-center md:items-start gap-6">
        <AvatarInitials name={`${student.firstName} ${student.lastName}`} photoUrl={student.avatarUrl} size="xl" className="ring-4 ring-indigo-500/20" />
        
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white">{student.firstName} {student.lastName}</h1>
            <Badge variant="custom" className={getStatusColor(student.status)}>{STATUS_LABELS[student.status]}</Badge>
          </div>
          <p className="text-indigo-400 font-medium mb-4">{student.enrollmentNumber} • {student.programName}</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-400">
            <span className="flex items-center"><Mail className="w-4 h-4 mr-2" /> {student.email}</span>
            <span className="flex items-center"><Phone className="w-4 h-4 mr-2" /> {student.phoneNumber}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-4 md:mt-0">
          <Button variant="ghost" onClick={() => onStatusChange(student.status)} className="flex items-center">
            <ShieldAlert className="w-4 h-4 mr-2" /> Status
          </Button>
          <Button variant="secondary" onClick={onEdit} className="flex items-center">
            <Edit className="w-4 h-4 mr-2" /> Edit
          </Button>
          <Button variant="danger" onClick={onDelete} className="flex items-center">
            <Trash2 className="w-4 h-4 mr-2" /> Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Nav */}
        <div className="lg:col-span-1">
          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-2 space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive ? 'bg-indigo-500/10 text-indigo-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-indigo-400' : 'text-gray-500'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === 'personal' && (
                <motion.div key="personal" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                  <InfoRow label="First Name" value={student.firstName} />
                  <InfoRow label="Last Name" value={student.lastName} />
                  <InfoRow label="Date of Birth" value={formatDate(student.dateOfBirth)} />
                  <InfoRow label="Gender" value={student.gender === 1 ? 'Male' : student.gender === 2 ? 'Female' : 'Other'} />
                  <InfoRow label="Blood Group" value={student.bloodGroup} />
                  <InfoRow label="Religion" value={student.religion} />
                  <InfoRow label="Aadhaar Number" value={student.aadhaarNumber} />
                  <InfoRow label="PAN Number" value={student.panNumber} />
                </motion.div>
              )}

              {activeTab === 'academic' && (
                <motion.div key="academic" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="mb-8">
                    <h3 className="text-sm font-medium text-white mb-4">Semester Progress</h3>
                    <div className="flex items-center justify-between relative">
                      <div className="absolute left-0 right-0 h-1 bg-white/10 rounded-full top-1/2 -translate-y-1/2 z-0" />
                      <div className="absolute left-0 h-1 bg-indigo-500 rounded-full top-1/2 -translate-y-1/2 z-0 transition-all duration-1000" style={{ width: `${(student.semester / 8) * 100}%` }} />
                      {[1,2,3,4,5,6,7,8].map(sem => (
                        <div key={sem} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 transition-colors ${sem <= student.semester ? 'bg-indigo-500 text-white shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-[#0F172A] border border-white/20 text-gray-500'}`}>
                          {sem}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                    <InfoRow label="Department" value={student.departmentName} />
                    <InfoRow label="Program" value={student.programName} />
                    <InfoRow label="Admission Date" value={formatDate(student.admissionDate)} />
                    <InfoRow label="Academic Year" value={student.academicYear} />
                    <InfoRow label="Section" value={student.section} />
                    <InfoRow label="Roll Number" value={student.rollNumber} />
                  </div>
                </motion.div>
              )}

              {activeTab === 'address' && (
                <motion.div key="address" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-sm font-medium text-white border-b border-white/10 pb-2 mb-4">Current Address</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {student.currentAddress}<br />
                      {student.currentCity}, {student.currentState}<br />
                      {student.currentPincode}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white border-b border-white/10 pb-2 mb-4">Permanent Address</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {student.permanentAddress}<br />
                      {student.permanentCity}, {student.permanentState}<br />
                      {student.permanentPincode}
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'guardian' && (
                <motion.div key="guardian" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="bg-white/5 p-4 rounded-xl">
                    <h3 className="text-sm font-medium text-indigo-400 mb-4">Father</h3>
                    <InfoRow label="Name" value={student.fatherName} />
                    <InfoRow label="Phone" value={student.fatherPhone} />
                    <InfoRow label="Occupation" value={student.fatherOccupation} />
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <h3 className="text-sm font-medium text-indigo-400 mb-4">Mother</h3>
                    <InfoRow label="Name" value={student.motherName} />
                    <InfoRow label="Phone" value={student.motherPhone} />
                    <InfoRow label="Occupation" value={student.motherOccupation} />
                  </div>
                  {student.localGuardianName && (
                    <div className="bg-white/5 p-4 rounded-xl md:col-span-2">
                      <h3 className="text-sm font-medium text-cyan-400 mb-4">Local Guardian</h3>
                      <div className="grid grid-cols-2 gap-x-8">
                        <InfoRow label="Name" value={student.localGuardianName} />
                        <InfoRow label="Phone" value={student.localGuardianPhone} />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
