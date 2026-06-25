import { create } from 'zustand';
import Cookies from 'js-cookie';
import { authApi, type LoginCredentials, type AuthResponse } from '@infrastructure/api/auth.api';

export interface AuthState {
  user: AuthResponse['user'] | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;
  error: string | null;
}

interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState & AuthActions>()((set) => ({
  user: null,
  token: Cookies.get('accessToken') || null,
  isAuthenticated: false,
  isAdmin: false,
  loading: false,
  error: null,

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const response = await authApi.login(credentials);
      Cookies.set('accessToken', response.accessToken, { expires: 1 });
      set({
        loading: false,
        isAuthenticated: true,
        user: response.user,
        token: response.accessToken,
        isAdmin: response.user.role === 'admin',
      });
    } catch (err) {
      set({ loading: false, error: (err as Error).message });
      throw err;
    }
  },

  logout: () => {
    Cookies.remove('accessToken');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isAdmin: false,
    });
  },

  clearError: () => set({ error: null }),
}));
