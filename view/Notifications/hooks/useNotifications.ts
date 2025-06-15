import { useQuery, useQueryClient } from '@tanstack/react-query';

import { Notification } from '../types';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const NOTIFICATIONS_QUERY_KEY = ['notifications'];

export const useNotifications = () => {
  const { data: notifications = [], isLoading } = useQuery({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    staleTime: 0,
    queryFn: async () => {
      const { data, error } = await supabaseClient
        .from('notifications')
        .select('*')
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
