import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from 'react';
import { Alert } from 'react-native';

import type { User } from '@/types/models';
import * as authApi from '@/api/auth';
import * as profileApi from '@/api/profile';
import { clearAuthToken, setAuthToken } from '@/auth/tokenStorage';

type AuthContextValue = {
  user: User | null;
  isBootstrapping: boolean;
  login: (body: authApi.LoginRequest) => Promise<void>;
  register: (body: authApi.RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  const refreshProfile = useCallback(async () => {
    const me = await profileApi.getProfile();
    setUser(me);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await refreshProfile();
      } catch {
        if (mounted) setUser(null);
      } finally {
        if (mounted) setIsBootstrapping(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [refreshProfile]);

  const login = useCallback(async (body: authApi.LoginRequest) => {
    try {
      const res = await authApi.login(body);
      await setAuthToken(res.token);
      setUser(res.user);
    } catch (error: any) {
      console.error(error);
      Alert.alert(
        'Login Failed',
        error?.response?.data?.error || 'An unexpected error occurred'
      );
      throw error;
    }
  }, []);

  const register = useCallback(async (body: authApi.RegisterRequest) => {
    const res = await authApi.register(body);
    await setAuthToken(res.token);
    setUser(res.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await clearAuthToken();
    } catch {
    } finally {
      setUser(null);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isBootstrapping,
      login,
      register,
      logout,
      refreshProfile
    }),
    [user, isBootstrapping, login, register, logout, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
