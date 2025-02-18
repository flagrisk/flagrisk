import { User, UserResponse } from '@supabase/supabase-js';
import { router, usePathname } from 'expo-router';
import { useEffect, useState } from 'react';

import { supabaseClient } from '../../lib/utils/supabaseClient';

const nonProtectedRoutes = ['/signin', '/signup', '/signup-success', '/welcome'];

export function useUser() {
  const [user, setUser] = useState<UserResponse['data']['user'] | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  useEffect(() => {
    fetchUser();

    const { data: authListener } = supabaseClient.auth.onAuthStateChange(
      (event: string, session) => {
        if (session && nonProtectedRoutes.includes(pathname)) {
          router.push('/dashboard');
        }

        if (!session && !nonProtectedRoutes.includes(pathname)) {
          router.push('/signin');
        }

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

  return { user, loading, refreshUser };
}
