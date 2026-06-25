'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@infrastructure/store/auth.store';
import { useCallback } from 'react';

export function useAuth() {
  const router = useRouter();
  const { user, token, isAuthenticated, isAdmin, loading, error, login, logout, clearError } = useAuthStore();

  const handleLogin = useCallback(
    async (credentials: Parameters<typeof login>[0]) => {
      try {
        await login(credentials);
        router.push('/admin/dashboard');
      } catch {
        // Login failed - stay on login page, error already displayed
      }
    },
    [login, router],
  );

  const handleLogout = useCallback(() => {
    logout();
    router.push('/admin/login');
  }, [logout, router]);

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    loading,
    error,
    login: handleLogin,
    logout: handleLogout,
    resetError: clearError,
  };
}
