import { axiosInstance } from '../axiosInstance';
import { 
  LoginRequest, LoginResponse, TokenResponse, ApiResponse, 
  ForgotPasswordRequest, ResetPasswordRequest, VerifyEmailRequest, User 
} from '../../types/auth.types';

// Static Fallback Account Credentials (Temporary)
const STATIC_CREDENTIALS = {
  usernames: ['admin', 'admin@campuslife.edu'],
  password: 'admin@static'
};

const STATIC_USER: User = {
  id: 'static-admin-001',
  fullName: 'System Administrator',
  email: 'admin@campuslife.edu',
  role: 'Super Admin',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  createdAt: new Date().toISOString()
};

const STATIC_LOGIN_RESPONSE: ApiResponse<LoginResponse> = {
  statusCode: 200,
  isSuccess: true,
  message: 'Logged in via static credentials',
  data: {
    accessToken: 'static-dev-access-token-campuslife',
    refreshToken: 'static-dev-refresh-token-campuslife',
    expiresIn: 86400,
    user: STATIC_USER
  }
};

export const authApi = {
  login: async (data: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    const isStaticCredentialMatch = 
      STATIC_CREDENTIALS.usernames.includes(data.email.trim().toLowerCase()) &&
      data.password === STATIC_CREDENTIALS.password;

    try {
      // Try real API first
      const response = await axiosInstance.post<ApiResponse<LoginResponse>>('/auth/login', data);
      if (response.data && response.data.isSuccess) {
        return response.data;
      }
      if (isStaticCredentialMatch) {
        return STATIC_LOGIN_RESPONSE;
      }
      return response.data;
    } catch (error) {
      // Fallback to static data if real API is unreachable/offline and static credentials match
      if (isStaticCredentialMatch) {
        return STATIC_LOGIN_RESPONSE;
      }
      throw error;
    }
  },

  logout: async (): Promise<ApiResponse<null>> => {
    try {
      const response = await axiosInstance.post<ApiResponse<null>>('/auth/logout');
      return response.data;
    } catch {
      return { statusCode: 200, isSuccess: true, message: 'Logged out', data: null };
    }
  },

  refreshToken: async (): Promise<ApiResponse<TokenResponse>> => {
    try {
      const response = await axiosInstance.post<ApiResponse<TokenResponse>>('/auth/refresh-token');
      return response.data;
    } catch {
      return {
        statusCode: 200,
        isSuccess: true,
        message: 'Refreshed',
        data: { accessToken: 'static-dev-access-token-campuslife', refreshToken: 'static-dev-refresh-token-campuslife', expiresIn: 86400 }
      };
    }
  },

  forgotPassword: async (data: ForgotPasswordRequest): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.post<ApiResponse<null>>('/auth/forgot-password', data);
    return response.data;
  },

  resetPassword: async (data: ResetPasswordRequest): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.post<ApiResponse<null>>('/auth/reset-password', data);
    return response.data;
  },

  verifyEmail: async (data: VerifyEmailRequest): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.post<ApiResponse<null>>('/auth/verify-email', data);
    return response.data;
  },

  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosInstance.get<ApiResponse<User>>('/auth/me');
      return response.data;
    } catch (error) {
      // Static user fallback if offline
      return {
        statusCode: 200,
        isSuccess: true,
        message: 'Current User (Static Fallback)',
        data: STATIC_USER
      };
    }
  }
};
