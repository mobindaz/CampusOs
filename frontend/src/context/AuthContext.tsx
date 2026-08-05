import React, { createContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authApi } from '../api/endpoints/auth.api';
import { LoginRequest, User } from '../types/auth.types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, setAuth, clearAuth, setLoading } = useAuthStore();

  const refreshUser = async () => {
    try {
      const response = await authApi.getCurrentUser();
      if (response.data && useAuthStore.getState().accessToken) {
        setAuth(response.data, useAuthStore.getState().accessToken!);
      } else {
        clearAuth();
      }
    } catch (error) {
      clearAuth();
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const token = useAuthStore.getState().accessToken;
      if (token) {
        // Keep active session if token exists
        setLoading(false);
      } else {
        clearAuth();
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = async (data: LoginRequest) => {
    const response = await authApi.login(data);
    if (response.data && response.isSuccess) {
      setAuth(response.data.user, response.data.accessToken);
      navigate('/reports');
    } else {
      throw new Error(response.message || 'Login failed');
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      clearAuth();
      navigate('/login');
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};
