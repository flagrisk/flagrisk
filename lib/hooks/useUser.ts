import { User } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';

import { supabaseClient } from '../../lib/utils/supabaseClient';

interface UserProfile extends User {
  avatar_url?: string;
  full_name?: string;
  country?: string;
}

export function useUser() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();

    const { data: authListener } = supabaseClient.auth.onAuthStateChange(
      (event: string, session) => {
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

  return { user, loading };
}
