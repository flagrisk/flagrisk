import { Session, UserResponse } from '@supabase/supabase-js';
import { router, usePathname } from 'expo-router';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

import { usePushNotificationHandler } from '../hooks/usePushNotificationHandler';

import { Routes } from '~/lib/enums/Routes';
import { useLocationUpdate } from '~/lib/hooks/useLocationUpdate';
import { supabaseClient } from '~/lib/utils/supabaseClient';

const nonProtectedRoutes: string[] = [
  Routes.SIGN_IN,
  Routes.SIGN_UP,
  Routes.SIGN_UP_SUCCESS,
  Routes.WELCOME,
  Routes.TRACKER,
  Routes.PRIVACY_POLICY,
  Routes.TERMS_OF_USE,
  Routes.FORGOT_PASSWORD,
];

const AUTH_PATHS: string[] = [Routes.SIGN_IN, Routes.SIGN_UP, Routes.SIGN_UP_SUCCESS];

interface AuthContextType {
  user: UserResponse['data']['user'] | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  isConnected: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserResponse['data']['user'] | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useLocationUpdate(user?.id);
  usePushNotificationHandler();

  useEffect(() => {
    fetchUser();

    const { data: authListener } = supabaseClient.auth.onAuthStateChange(
      (event: string, session) => {
        setSession(session);

        if (event === 'SIGNED_IN') {
          fetchUser();
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
        }
      }
    );

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const routesGuard = useCallback(async () => {
    if (!session && !nonProtectedRoutes.includes(pathname)) {
      router.replace(Routes.SIGN_IN);
    }

    if (session && AUTH_PATHS.includes(pathname)) {
      router.replace(Routes.TRACKER);
    }
  }, [pathname, session]);

  useEffect(() => {
    routesGuard();
  }, [pathname, session]);

  const fetchUser = async () => {
    try {
      const {
        data: { user: userData },
      } = await supabaseClient.auth.getUser();
      if (userData) {
        setUser(userData);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshUser = async () => {
    await fetchUser();
  };

  const value = { user, loading, refreshUser, isConnected: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
