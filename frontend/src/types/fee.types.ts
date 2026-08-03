export enum FeeType {
  TuitionFee = 1,
  HostelFee = 2,
  TransportFee = 3,
  LibraryFee = 4,
  ExamFee = 5,
  AdmissionFee = 6,
  LabFee = 7,
  Miscellaneous = 8
}

export enum PaymentStatus {
  Pending = 1,
  Partial = 2,
  Paid = 3,
  Overdue = 4,
  Waived = 5,
  Refunded = 6
}

export enum PaymentMethod {
  Cash = 1,
  CreditCard = 2,
  DebitCard = 3,
  NetBanking = 4,
  UPI = 5,
  DemandDraft = 6,
  BankTransfer = 7
}

export interface FeeStructure {
  id: string;
  name: string;
  departmentId: string;
  semester: number;
  academicYear: string;
  feeType: FeeType;
  amount: number;
  dueDate: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
}

export interface FeeInvoice {
  id: string;
  invoiceNumber: string;
  studentId: string;
  studentName: string;
  studentEnrollmentNumber: string;
  departmentId: string;
  semester: number;
  academicYear: string;
  feeType: FeeType;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  dueDate: string;
  status: PaymentStatus;
  issueDate: string;
  payments: FeePayment[];
}

export interface FeePayment {
  id: string;
  invoiceId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: PaymentMethod;
  transactionReference?: string;
  remarks?: string;
  recordedBy: string;
}

export interface CreateFeeStructureRequest {
  name: string;
  departmentId: string;
  semester: number;
  academicYear: string;
  feeType: FeeType;
  amount: number;
  dueDate: string;
  description?: string;
}

export interface GenerateInvoiceRequest {
  studentId: string;
  feeStructureId: string;
  dueDate: string;
  remarks?: string;
}

export interface RecordPaymentRequest {
  invoiceId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  transactionReference?: string;
  remarks?: string;
}

export interface StudentFeeSummary {
  studentId: string;
  totalBilled: number;
  totalPaid: number;
  totalDue: number;
  totalOverdue: number;
}

export interface FeeStats {
  totalBilled: number;
  totalCollected: number;
  pendingDues: number;
  overdueAmount: number;
}

export interface FeeInvoicesQueryParams {
  searchTerm?: string;
  studentId?: string;
  departmentId?: string;
  semester?: number;
  academicYear?: string;
  feeType?: FeeType;
  status?: PaymentStatus;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export const FEE_TYPE_LABELS: Record<number, string> = {
  [FeeType.TuitionFee]: 'Tuition Fee',
  [FeeType.HostelFee]: 'Hostel Fee',
  [FeeType.TransportFee]: 'Transport Fee',
  [FeeType.LibraryFee]: 'Library Fee',
  [FeeType.ExamFee]: 'Exam Fee',
  [FeeType.AdmissionFee]: 'Admission Fee',
  [FeeType.LabFee]: 'Lab Fee',
  [FeeType.Miscellaneous]: 'Miscellaneous'
};

export const PAYMENT_STATUS_LABELS: Record<number, string> = {
  [PaymentStatus.Pending]: 'Pending',
  [PaymentStatus.Partial]: 'Partial',
  [PaymentStatus.Paid]: 'Paid',
  [PaymentStatus.Overdue]: 'Overdue',
  [PaymentStatus.Waived]: 'Waived',
  [PaymentStatus.Refunded]: 'Refunded'
};

export const PAYMENT_METHOD_LABELS: Record<number, string> = {
  [PaymentMethod.Cash]: 'Cash',
  [PaymentMethod.CreditCard]: 'Credit Card',
  [PaymentMethod.DebitCard]: 'Debit Card',
  [PaymentMethod.NetBanking]: 'Net Banking',
  [PaymentMethod.UPI]: 'UPI',
  [PaymentMethod.DemandDraft]: 'Demand Draft',
  [PaymentMethod.BankTransfer]: 'Bank Transfer'
};

export function getPaymentStatusColor(status: PaymentStatus): string {
  switch (status) {
    case PaymentStatus.Paid:
      return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case PaymentStatus.Pending:
      return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case PaymentStatus.Partial:
      return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case PaymentStatus.Overdue:
      return 'bg-red-500/10 text-red-500 border-red-500/20';
    case PaymentStatus.Waived:
      return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    case PaymentStatus.Refunded:
      return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
    default:
      return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
  }
}
