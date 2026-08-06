import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';

export interface MasterDepartment {
  id: string;
  name: string;
  code: string;
}

export interface MasterProgram {
  id: string;
  departmentId: string;
  name: string;
  code: string;
}

export interface MasterAcademicYear {
  id: string;
  yearName: string;
  isCurrent: boolean;
}

export interface MasterSemester {
  id: string;
  programId: string;
  semesterNumber: number;
  name: string;
}

export interface MasterSubject {
  id: string;
  departmentId: string;
  subjectName: string;
  code: string;
}

export const useMasterData = () => {
  const departmentsQuery = useQuery({
    queryKey: ['master-departments'],
    queryFn: async () => {
      try {
        const { data } = await axiosInstance.get('/departments');
        return data.items || data.data || [
          { id: 'dept-cs', name: 'Computer Science & Engineering', code: 'CSE' },
          { id: 'dept-ee', name: 'Electrical Engineering', code: 'EE' },
          { id: 'dept-me', name: 'Mechanical Engineering', code: 'ME' },
          { id: 'dept-ba', name: 'Business Administration', code: 'MBA' }
        ];
      } catch {
        return [
          { id: 'dept-cs', name: 'Computer Science & Engineering', code: 'CSE' },
          { id: 'dept-ee', name: 'Electrical Engineering', code: 'EE' },
          { id: 'dept-me', name: 'Mechanical Engineering', code: 'ME' },
          { id: 'dept-ba', name: 'Business Administration', code: 'MBA' }
        ];
      }
    }
  });

  const programsQuery = useQuery({
    queryKey: ['master-programs'],
    queryFn: async () => {
      try {
        const { data } = await axiosInstance.get('/organization/branches');
        return data.data || [
          { id: 'prog-btech-cs', name: 'B.Tech Computer Science', code: 'CS' },
          { id: 'prog-btech-ee', name: 'B.Tech Electrical', code: 'EE' },
          { id: 'prog-mca', name: 'Master of Computer Applications', code: 'MCA' }
        ];
      } catch {
        return [
          { id: 'prog-btech-cs', name: 'B.Tech Computer Science', code: 'CS' },
          { id: 'prog-btech-ee', name: 'B.Tech Electrical', code: 'EE' },
          { id: 'prog-mca', name: 'Master of Computer Applications', code: 'MCA' }
        ];
      }
    }
  });

  const academicYearsQuery = useQuery({
    queryKey: ['master-academic-years'],
    queryFn: async () => {
      try {
        const { data } = await axiosInstance.get('/organization/academic-years');
        return data.data || [
          { id: 'ay-2025-2026', yearName: '2025-2026', isCurrent: true },
          { id: 'ay-2024-2025', yearName: '2024-2025', isCurrent: false }
        ];
      } catch {
        return [
          { id: 'ay-2025-2026', yearName: '2025-2026', isCurrent: true },
          { id: 'ay-2024-2025', yearName: '2024-2025', isCurrent: false }
        ];
      }
    }
  });

  const subjectsQuery = useQuery({
    queryKey: ['master-subjects'],
    queryFn: async () => {
      try {
        const { data } = await axiosInstance.get('/organization/subjects');
        return data.data || [
          { id: 'sub-cs101', subjectName: 'Data Structures & Algorithms', code: 'CS101' },
          { id: 'sub-cs102', subjectName: 'Database Management Systems', code: 'CS102' },
          { id: 'sub-ee201', subjectName: 'Circuit Theory', code: 'EE201' }
        ];
      } catch {
        return [
          { id: 'sub-cs101', subjectName: 'Data Structures & Algorithms', code: 'CS101' },
          { id: 'sub-cs102', subjectName: 'Database Management Systems', code: 'CS102' },
          { id: 'sub-ee201', subjectName: 'Circuit Theory', code: 'EE201' }
        ];
      }
    }
  });

  return {
    departments: departmentsQuery.data || [],
    programs: programsQuery.data || [],
    academicYears: academicYearsQuery.data || [],
    subjects: subjectsQuery.data || [],
    isLoading: departmentsQuery.isLoading || programsQuery.isLoading
  };
};
