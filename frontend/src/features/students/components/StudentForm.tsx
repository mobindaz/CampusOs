import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { createStudentSchema, CreateStudentFormValues } from '../schemas/student.schema';
import { Gender, BloodGroup, AdmissionType, Category } from '../../../types/student.types';
// @ts-ignore
import { Input } from '../../../components/ui/Input/Input';
// @ts-ignore
import { Button } from '../../../components/ui/Button/Button';
import { Select } from '../../../components/shared/Select';

const STEPS = ['Personal', 'Academic', 'Contact', 'Guardian', 'Review'];

interface StudentFormProps {
  defaultValues?: Partial<CreateStudentFormValues>;
  onSubmit: (data: CreateStudentFormValues) => void;
  isLoading: boolean;
  mode: 'create' | 'edit';
}

export function StudentForm({ defaultValues, onSubmit, isLoading, mode }: StudentFormProps) {
  const [step, setStep] = useState(0);

  const { register, handleSubmit, formState: { errors }, trigger, getValues } = useForm<CreateStudentFormValues>({
    resolver: zodResolver(createStudentSchema),
    defaultValues: {
      ...defaultValues,
      isHostelResident: defaultValues?.isHostelResident ?? false,
      isTransportUser: defaultValues?.isTransportUser ?? false,
      hasScholarship: defaultValues?.hasScholarship ?? false,
    } as any
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof CreateStudentFormValues)[] = [];
    if (step === 0) fieldsToValidate = ['firstName', 'lastName', 'email', 'phoneNumber', 'dateOfBirth', 'gender', 'bloodGroup', 'category'];
    if (step === 1) fieldsToValidate = ['departmentId', 'programName', 'admissionDate', 'admissionType', 'academicYear', 'semester'];
    if (step === 2) fieldsToValidate = ['currentAddress', 'currentCity', 'currentState', 'currentPincode', 'permanentAddress', 'permanentCity', 'permanentState', 'permanentPincode'];
    if (step === 3) fieldsToValidate = ['fatherName', 'fatherPhone', 'motherName', 'motherPhone'];

    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep(prev => Math.min(prev + 1, 4));
  };

  const prevStep = () => setStep(prev => Math.max(prev - 1, 0));

  return (
    <div className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 shadow-xl max-w-4xl mx-auto">
      {/* Stepper Header */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -z-10 -translate-y-1/2"></div>
        {STEPS.map((s, idx) => (
          <div key={s} className="flex flex-col items-center bg-[#1E293B] px-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${step > idx ? 'bg-emerald-500 text-white' : step === idx ? 'bg-indigo-500 text-white ring-4 ring-indigo-500/20' : 'bg-[#0F172A] text-gray-500 border border-white/10'}`}>
              {step > idx ? <Check className="w-4 h-4" /> : idx + 1}
            </div>
            <span className={`text-xs mt-2 ${step === idx ? 'text-indigo-400 font-medium' : 'text-gray-500'}`}>{s}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="overflow-hidden relative min-h-[400px]">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input label="First Name" {...register('firstName')} error={errors.firstName?.message} />
                <Input label="Last Name" {...register('lastName')} error={errors.lastName?.message} />
                <Input label="Email Address" type="email" {...register('email')} error={errors.email?.message} />
                <Input label="Mobile Number" {...register('phoneNumber')} error={errors.phoneNumber?.message} />
                <Input label="Date of Birth" type="date" {...register('dateOfBirth')} error={errors.dateOfBirth?.message} />
                <Select label="Gender" {...register('gender', { valueAsNumber: true })} error={errors.gender?.message} options={[
                  { value: Gender.Male, label: 'Male' }, { value: Gender.Female, label: 'Female' }, { value: Gender.Other, label: 'Other' }
                ]} />
                <Select label="Category" {...register('category', { valueAsNumber: true })} error={errors.category?.message} options={[
                  { value: Category.General, label: 'General' }, { value: Category.OBC, label: 'OBC' }, { value: Category.SC, label: 'SC' }, { value: Category.ST, label: 'ST' }
                ]} />
                <Select label="Blood Group" {...register('bloodGroup', { valueAsNumber: true })} error={errors.bloodGroup?.message} options={[
                  { value: BloodGroup.OPositive, label: 'O+' }, { value: BloodGroup.ONegative, label: 'O-' }, { value: BloodGroup.APositive, label: 'A+' }, { value: BloodGroup.BPositive, label: 'B+' }
                ]} />
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Select label="Department" {...register('departmentId')} error={errors.departmentId?.message} options={[
                  { value: 'cs-01', label: 'Computer Science' }, { value: 'me-01', label: 'Mechanical Eng' }
                ]} />
                <Input label="Program Name" placeholder="e.g. B.Tech CSE" {...register('programName')} error={errors.programName?.message} />
                <Input label="Admission Date" type="date" {...register('admissionDate')} error={errors.admissionDate?.message} />
                <Select label="Admission Type" {...register('admissionType', { valueAsNumber: true })} error={errors.admissionType?.message} options={[
                  { value: AdmissionType.Regular, label: 'Regular' }, { value: AdmissionType.LateralEntry, label: 'Lateral Entry' }, { value: AdmissionType.Management, label: 'Management' }
                ]} />
                <Input label="Academic Year (YYYY-YY)" placeholder="2023-24" {...register('academicYear')} error={errors.academicYear?.message} />
                <Input label="Semester" type="number" min={1} max={8} {...register('semester', { valueAsNumber: true })} error={errors.semester?.message} />
                <Input label="Section" {...register('section')} error={errors.section?.message} />
                <Input label="Roll Number" {...register('rollNumber')} error={errors.rollNumber?.message} />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-6">
              <div>
                <h4 className="text-sm font-medium text-white mb-3">Current Address</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <Input label="Street Address" {...register('currentAddress')} error={errors.currentAddress?.message} />
                  </div>
                  <Input label="City" {...register('currentCity')} error={errors.currentCity?.message} />
                  <Input label="State" {...register('currentState')} error={errors.currentState?.message} />
                  <Input label="Pincode" {...register('currentPincode')} error={errors.currentPincode?.message} />
                </div>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-white">Permanent Address</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <Input label="Street Address" {...register('permanentAddress')} error={errors.permanentAddress?.message} />
                  </div>
                  <Input label="City" {...register('permanentCity')} error={errors.permanentCity?.message} />
                  <Input label="State" {...register('permanentState')} error={errors.permanentState?.message} />
                  <Input label="Pincode" {...register('permanentPincode')} error={errors.permanentPincode?.message} />
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-white border-b border-white/10 pb-2">Father's Details</h4>
                  <Input label="Name" {...register('fatherName')} error={errors.fatherName?.message} />
                  <Input label="Mobile Number" {...register('fatherPhone')} error={errors.fatherPhone?.message} />
                  <Input label="Occupation" {...register('fatherOccupation')} error={errors.fatherOccupation?.message} />
                </div>
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-white border-b border-white/10 pb-2">Mother's Details</h4>
                  <Input label="Name" {...register('motherName')} error={errors.motherName?.message} />
                  <Input label="Mobile Number" {...register('motherPhone')} error={errors.motherPhone?.message} />
                  <Input label="Occupation" {...register('motherOccupation')} error={errors.motherOccupation?.message} />
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-6">
              <div className="bg-[#0F172A] border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-medium text-white mb-4">Review Details</h3>
                <div className="grid grid-cols-2 gap-y-4 text-sm">
                  <div><span className="text-gray-500">Name:</span> <span className="text-white ml-2">{getValues('firstName')} {getValues('lastName')}</span></div>
                  <div><span className="text-gray-500">Email:</span> <span className="text-white ml-2">{getValues('email')}</span></div>
                  <div><span className="text-gray-500">Program:</span> <span className="text-white ml-2">{getValues('programName')}</span></div>
                  <div><span className="text-gray-500">Semester:</span> <span className="text-white ml-2">{getValues('semester')}</span></div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center p-4 border border-white/10 rounded-xl cursor-pointer hover:bg-white/5 transition">
                  <input type="checkbox" {...register('isHostelResident')} className="mr-4 w-5 h-5 rounded border-white/20 text-indigo-500 focus:ring-indigo-500 bg-[#0F172A]" />
                  <div>
                    <p className="text-sm font-medium text-white">Hostel Resident</p>
                    <p className="text-xs text-gray-500">Student stays in campus hostel</p>
                  </div>
                </label>
                <label className="flex items-center p-4 border border-white/10 rounded-xl cursor-pointer hover:bg-white/5 transition">
                  <input type="checkbox" {...register('isTransportUser')} className="mr-4 w-5 h-5 rounded border-white/20 text-indigo-500 focus:ring-indigo-500 bg-[#0F172A]" />
                  <div>
                    <p className="text-sm font-medium text-white">Transport User</p>
                    <p className="text-xs text-gray-500">Student uses college buses</p>
                  </div>
                </label>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between items-center mt-8 pt-4 border-t border-white/10">
          <Button type="button" variant="ghost" onClick={prevStep} disabled={step === 0 || isLoading}>
            <ChevronLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          
          {step < 4 ? (
            <Button type="button" variant="primary" onClick={nextStep}>
              Next <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button type="submit" variant="primary" disabled={isLoading}>
              {isLoading ? 'Saving...' : mode === 'create' ? 'Enroll Student' : 'Save Changes'} <Check className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
