import { useQuery } from '@tanstack/react-query';

import { supabaseClient } from '../utils/supabaseClient';

const getProfileQueryKey = (userId?: string) => ['profile', userId];

export const useProfiles = ({ userId }: { userId?: string }) => {
  const { data: profile, isLoading } = useQuery({
    queryKey: getProfileQueryKey(userId),
    enabled: !!userId,
    queryFn: async () => {
      if (!userId) return null;
      const { data, error } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        throw error;
      }

      return data;
    },
  });

  return { profile, isLoading };
};
