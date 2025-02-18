import { User } from '@supabase/supabase-js';
import { router, usePathname } from 'expo-router';
import { useEffect, useState } from 'react';

import { supabaseClient } from '../../lib/utils/supabaseClient';

interface UserProfile extends User {
  avatar_url?: string;
  full_name?: string;
  country?: string;
}
const nonProtectedRoutes = ['/signin', '/signup', '/signup-success'];

export function useUser() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  useEffect(() => {
    fetchUser();

    const { data: authListener } = supabaseClient.auth.onAuthStateChange(
      (event: string, session) => {
        if (session && nonProtectedRoutes.includes(pathname)) {
          router.push('/settings');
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
        data: { user },
      } = await supabaseClient.auth.getUser();
      if (user) {
        const { data: profile } = await supabaseClient
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        setUser({
          ...user,
          ...profile,
        });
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
