import axiosInstance from '../axiosInstance';

export interface AttendancePredictionResult {
  studentId: string;
  currentAttendancePercent: number;
  predictedFinalPercent: number;
  isShortageRisk: boolean;
  recommendedClassesToAttend: number;
}

export interface AIStudyPlan {
  studentId: string;
  recommendedSchedule: Array<{ day: string; subject: string; hours: number; topicFocus: string }>;
}

export interface GeneratedQuestion {
  id: string;
  topic: string;
  questionText: string;
  options?: string[];
  correctAnswer: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface PlacementSuggestion {
  companyName: string;
  matchScorePercent: number;
  skillsMatched: string[];
  recommendedImprovements: string[];
}

export const aiApi = {
  // 1. Attendance Prediction
  predictAttendance: async (studentId: string): Promise<AttendancePredictionResult> => {
    const { data } = await axiosInstance.get(`/ai/attendance-prediction/${studentId}`);
    return data.data || {
      studentId,
      currentAttendancePercent: 72.5,
      predictedFinalPercent: 78.0,
      isShortageRisk: true,
      recommendedClassesToAttend: 6
    };
  },

  // 2. AI Study Planner
  generateStudyPlan: async (studentId: string): Promise<AIStudyPlan> => {
    const { data } = await axiosInstance.post('/ai/study-plan', { studentId });
    return data.data || {
      studentId,
      recommendedSchedule: [
        { day: 'Monday', subject: 'Data Structures', hours: 2, topicFocus: 'Binary Search Trees & Heap Sort' },
        { day: 'Tuesday', subject: 'Database Management', hours: 1.5, topicFocus: 'SQL Joins & Normalization' },
        { day: 'Wednesday', subject: 'Operating Systems', hours: 2, topicFocus: 'Process Scheduling & Deadlocks' }
      ]
    };
  },

  // 3. Question & Paper Generator
  generateQuestionPaper: async (subjectCode: string, difficulty: string): Promise<GeneratedQuestion[]> => {
    const { data } = await axiosInstance.post('/ai/question-paper', { subjectCode, difficulty });
    return data.data || [
      { id: 'q1', topic: 'Algorithms', questionText: 'What is the time complexity of QuickSort in the average case?', options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(1)'], correctAnswer: 'O(n log n)', difficulty: 'Easy' },
      { id: 'q2', topic: 'Trees', questionText: 'Explain the difference between B-Tree and B+ Tree indexing.', correctAnswer: 'B+ Trees store data pointers only in leaf nodes.', difficulty: 'Medium' }
    ];
  },

  // 4. Student Chat Assistant
  askAiAssistant: async (prompt: string): Promise<string> => {
    const { data } = await axiosInstance.post('/ai/chat', { prompt });
    return data.data?.response || "I am your CampusLife OS AI Assistant. How can I help you today with your timetable, fees, or exam schedules?";
  },

  // 5. Resume Review & Placement Matcher
  reviewResumeAndSuggest: async (studentId: string): Promise<{ score: number; suggestions: PlacementSuggestion[] }> => {
    const { data } = await axiosInstance.post('/ai/resume-review', { studentId });
    return data.data || {
      score: 85,
      suggestions: [
        { companyName: 'Google Software Engineer Drive', matchScorePercent: 92, skillsMatched: ['React', 'Data Structures', 'C#'], recommendedImprovements: ['Add Docker experience', 'Include System Design project'] },
        { companyName: 'Microsoft Cloud Associate', matchScorePercent: 88, skillsMatched: ['SQL', 'ASP.NET', 'TypeScript'], recommendedImprovements: ['Certify in Azure Fundamentals'] }
      ]
    };
  },

  // 6. Complaint Auto Categorization
  categorizeComplaint: async (title: string, description: string): Promise<{ category: string; priority: string }> => {
    const { data } = await axiosInstance.post('/ai/categorize-complaint', { title, description });
    return data.data || { category: 'Maintenance', priority: 'High' };
  }
};
