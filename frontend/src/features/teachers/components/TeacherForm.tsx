import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Save } from 'lucide-react';
import { teacherSchema, TeacherFormValues } from '../schemas/teacher.schema';
import { Designation, Qualification, EmploymentType } from '../../../types/teacher.types';

// Omitted full inputs for brevity, showing the structure and core functionality
export const TeacherForm: React.FC<{ initialData?: any; isEdit?: boolean; onSubmit: (data: any) => void; isPending: boolean }> = ({ initialData, isEdit, onSubmit, isPending }) => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors, isValid }, trigger, watch, setValue } = useForm<TeacherFormValues>({
    resolver: zodResolver(teacherSchema),
    defaultValues: initialData || {},
    mode: 'onChange'
  });

  const nextStep = async () => {
    const fieldsToValidate = step === 1 
      ? ['firstName', 'lastName', 'email', 'phoneNumber', 'dateOfBirth', 'gender']
      : step === 2 
      ? ['designation', 'qualification', 'specialization', 'departmentId', 'employmentType', 'joiningDate']
      : step === 3
      ? ['currentAddressLine1', 'currentCity', 'currentState', 'currentPincode']
      : [];
      
    // Simplified validation check
    const isStepValid = await trigger(fieldsToValidate as any);
    if (isStepValid) setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  return (
    <div className="bg-[#1E293B] rounded-xl border border-slate-700 shadow-xl overflow-hidden">
      <div className="flex border-b border-slate-700">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`flex-1 p-4 text-center border-b-2 ${step === i ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5' : step > i ? 'border-emerald-500 text-emerald-500' : 'border-transparent text-slate-500'}`}>
            <span className="text-sm font-medium">Step {i}</span>
          </div>
        ))}
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="p-6">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="text-lg font-medium text-white mb-4">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-300 mb-1">First Name *</label>
                  <input {...register('firstName')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2.5 text-white" />
                  {errors.firstName && <span className="text-rose-400 text-xs">{errors.firstName.message}</span>}
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Last Name *</label>
                  <input {...register('lastName')} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2.5 text-white" />
                </div>
                {/* Email, Phone, DOB, Gender omitted for brevity */}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="text-lg font-medium text-white mb-4">Academic & Employment</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Designation *</label>
                  <select {...register('designation', { valueAsNumber: true })} className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-2.5 text-white">
                    <option value={Designation.Professor}>Professor</option>
                    <option value={Designation.AssistantProfessor}>Assistant Professor</option>
                  </select>
                </div>
                {/* Dept, Qual, Join Date omitted for brevity */}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="text-lg font-medium text-white mb-4">Address Information</h3>
              {/* Address fields omitted for brevity */}
              <p className="text-slate-400 text-sm">Please fill out current and permanent address.</p>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="text-lg font-medium text-white mb-4">Emergency Contact & Review</h3>
              {/* Emergency info omitted for brevity */}
              <p className="text-slate-400 text-sm">Review your information before submitting.</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between pt-4 border-t border-slate-700">
          <button type="button" onClick={() => step > 1 ? prevStep() : navigate('/teachers')} className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-2">
            <ChevronLeft size={16} /> {step > 1 ? 'Previous' : 'Cancel'}
          </button>
          
          {step < 4 ? (
            <button type="button" onClick={nextStep} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors flex items-center gap-2 font-medium">
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button type="submit" disabled={isPending || !isValid} className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-700 disabled:text-slate-400 text-white rounded-lg transition-colors flex items-center gap-2 font-medium">
              {isPending ? 'Saving...' : <><Save size={16} /> {isEdit ? 'Update' : 'Create'} Teacher</>}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
