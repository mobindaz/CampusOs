export interface User {
  id: string;
  firstName?: string;
  lastName?: string;
  fullName: string;
  email: string;
  username?: string;
  role: string;
  profilePhotoUrl?: string | null;
  avatarUrl?: string | null;
  permissions?: string[];
  createdAt?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
  tokenType?: string;
  user: User;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
}

export interface ApiResponse<T> {
  success?: boolean;
  isSuccess?: boolean;
  statusCode?: number;
  data: T | null;
  message: string | null;
  errors?: string[] | null;
  traceId?: string | null;
  timestamp?: string;
}

export interface ForgotPasswordRequest { email: string; }
export interface ResetPasswordRequest { token: string; newPassword: string; confirmPassword: string; }
export interface VerifyEmailRequest { token: string; }

export type UserRole = 'SuperAdmin' | 'Admin' | 'Faculty' | 'Student' | 'Accountant' | 'Librarian' | 'HostelWarden' | 'TransportManager' | 'PlacementOfficer';

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
