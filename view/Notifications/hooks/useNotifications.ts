import { useQuery, useQueryClient } from '@tanstack/react-query';

import { Notification } from '../types';

import { useUser } from '~/lib/hooks/useUser';
import { supabaseClient } from '~/lib/utils/supabaseClient';

export const NOTIFICATIONS_QUERY_KEY = ['notifications'];

export const useNotifications = () => {
  const { user } = useUser();
  const userId = user?.id;

  const { data: notifications = [], isLoading } = useQuery({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    staleTime: 0,
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabaseClient
        .from('notifications')
        .select('*')
        .eq('target_id', userId ?? '')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      return data as Notification[];
    },
  });

  return { notifications, isLoading };
};

export const useInvalidateNotifications = () => {
  const queryClient = useQueryClient();

  const invalidateNotifications = () => {
    queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
  };

  return { invalidateNotifications };
};
