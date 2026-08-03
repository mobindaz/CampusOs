export interface User {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  username: string;
  role: string;
  profilePhotoUrl: string | null;
  permissions: string[];
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginResponse {
  accessToken: string;
  expiresIn: number;
  tokenType: string;
  user: User;
}

export interface TokenResponse {
  accessToken: string;
  expiresIn: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message: string | null;
  errors: string[] | null;
  traceId: string | null;
  timestamp: string;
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
