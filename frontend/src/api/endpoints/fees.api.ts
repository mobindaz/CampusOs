import axiosInstance from '../../api/axiosInstance';
import {
  FeeStructure,
  FeeInvoice,
  FeePayment,
  CreateFeeStructureRequest,
  GenerateInvoiceRequest,
  RecordPaymentRequest,
  StudentFeeSummary,
  FeeStats,
  FeeInvoicesQueryParams
} from '../../types/fee.types';

export const getStructures = async (): Promise<FeeStructure[]> => {
  const response = await axiosInstance.get('/fees/structures');
  return response.data;
};

export const createStructure = async (data: CreateFeeStructureRequest): Promise<FeeStructure> => {
  const response = await axiosInstance.post('/fees/structures', data);
  return response.data;
};

export const updateStructure = async (id: string, data: Partial<CreateFeeStructureRequest>): Promise<FeeStructure> => {
  const response = await axiosInstance.put(`/fees/structures/${id}`, data);
  return response.data;
};

export const deleteStructure = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/fees/structures/${id}`);
};

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
}

export const getInvoices = async (params: FeeInvoicesQueryParams): Promise<PaginatedList<FeeInvoice>> => {
  const response = await axiosInstance.get('/fees/invoices', { params });
  return response.data;
};

export const getInvoiceById = async (id: string): Promise<FeeInvoice> => {
  const response = await axiosInstance.get(`/fees/invoices/${id}`);
  return response.data;
};

export const generateInvoice = async (data: GenerateInvoiceRequest): Promise<FeeInvoice> => {
  const response = await axiosInstance.post('/fees/invoices', data);
  return response.data;
};

export const recordPayment = async (data: RecordPaymentRequest): Promise<FeePayment> => {
  const response = await axiosInstance.post('/fees/payments', data);
  return response.data;
};

export const getStudentFeeSummary = async (studentId: string): Promise<StudentFeeSummary> => {
  const response = await axiosInstance.get(`/fees/students/${studentId}/summary`);
  return response.data;
};

export const getStats = async (): Promise<FeeStats> => {
  const response = await axiosInstance.get('/fees/stats');
  return response.data;
};

export const exportFees = async (params: FeeInvoicesQueryParams, format: 'excel' | 'pdf'): Promise<Blob> => {
  const response = await axiosInstance.get(`/fees/export`, {
    params: { ...params, format },
    responseType: 'blob'
  });
  return response.data;
};
