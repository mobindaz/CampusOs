import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { User, AuthState } from '../types/auth.types';
import { STORAGE_KEYS } from '../lib/helpers/localStorageHelper';

interface AuthStore extends AuthState {
  setAuth: (user: User, accessToken: string) => void;
  setAccessToken: (accessToken: string) => void;
  clearAuth: () => void;
  logout: () => void;
  setLoading: (isLoading: boolean) => void;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: true,
};

export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setAuth: (user, accessToken) =>
          set({ user, accessToken, isAuthenticated: true, isLoading: false }),
        setAccessToken: (accessToken) =>
          set({ accessToken }),
        clearAuth: () =>
          set({ ...initialState, isLoading: false }),
        logout: () =>
          set({ ...initialState, isLoading: false }),
        setLoading: (isLoading) =>
          set({ isLoading }),
      }),
      {
        name: STORAGE_KEYS.USER,
        partialize: (state) => ({ user: state.user, accessToken: state.accessToken }),
      }
    )
  )
);
