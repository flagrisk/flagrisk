import { useQuery, useQueryClient } from '@tanstack/react-query';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const ALERTS_QUERY_KEY = ['alerts'];

export const useAlerts = () => {
  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ALERTS_QUERY_KEY,
    queryFn: async () => {
      const { data, error } = await supabaseClient.from('alert').select('*');

      if (error) {
        throw error;
      }

      return data;
    },
  });

  return { alerts, isLoading };
};

export const useInvalidateAlerts = () => {
  const queryClient = useQueryClient();

  const invalidateAlerts = () => {
    queryClient.invalidateQueries({ queryKey: ALERTS_QUERY_KEY });
  };

  return { invalidateAlerts };
};
