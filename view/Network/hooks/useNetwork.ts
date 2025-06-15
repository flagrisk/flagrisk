import { useQuery, useQueryClient } from '@tanstack/react-query';

import { NetworkTypeWithAvatar } from '../types';

import { useUser } from '~/lib/hooks/useUser';
import { supabaseClient } from '~/lib/utils/supabaseClient';

export const NETWORK_QUERY_KEY = ['network'];

export const useNetwork = () => {
  const { user } = useUser();
  const userId = user?.id;
  const { data: contacts = [], isLoading } = useQuery({
    enabled: !!userId,
    queryKey: NETWORK_QUERY_KEY,
    staleTime: 0,
    queryFn: async () => {
      if (!userId) {
        return [];
      }

      const { data, error } = await supabaseClient
        .from('networks')
        .select('*')
        .eq('sender_id', userId);

      if (error) {
        throw error;
      }

      return data;
    },
  });

  return { contacts: contacts as NetworkTypeWithAvatar[], isLoading };
};

export const useInvalidateNetwork = () => {
  const queryClient = useQueryClient();

  const invalidateNetwork = () => {
    queryClient.invalidateQueries({ queryKey: NETWORK_QUERY_KEY });
  };

  return { invalidateNetwork };
};
