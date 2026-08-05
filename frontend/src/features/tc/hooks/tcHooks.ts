import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tcApi } from '../../../api/endpoints/tc.api';
import { TcApplication, TcWorkflowTemplate } from '../../../types/tc.types';

export const useTcApplications = (params: any) => {
  return useQuery({ queryKey: ['tc-applications', params], queryFn: () => tcApi.getApplications(params) });
};

export const useTcApplication = (id: string) => {
  return useQuery({ queryKey: ['tc-application', id], queryFn: () => tcApi.getApplicationById(id), enabled: !!id });
};

export const useMyTcApplications = (studentId: string) => {
  return useQuery({ queryKey: ['my-tc-applications', studentId], queryFn: () => tcApi.getMyApplications(studentId), enabled: !!studentId });
};

export const useProcessStep = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string, data: any }) => tcApi.processStep(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tc-application', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['tc-applications'] });
    }
  });
};

export const useWorkflowTemplates = () => {
  return useQuery({ queryKey: ['tc-workflow-templates'], queryFn: () => tcApi.getWorkflowTemplates() });
};

export const useApplyForTc = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: tcApi.applyForTc,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tc-applications'] })
  });
};

export const useTcStats = () => {
  return useQuery({ queryKey: ['tc-stats'], queryFn: () => tcApi.getStats() });
};
