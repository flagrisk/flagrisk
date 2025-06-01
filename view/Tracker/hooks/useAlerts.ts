import { useQuery, useQueryClient } from '@tanstack/react-query';

import { RiskState } from '../components/AlertProfilingSheet/constants';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const ALERTS_QUERY_KEY = ['alerts'];

export const useAlerts = () => {
  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ALERTS_QUERY_KEY,
    staleTime: 0,
    queryFn: async () => {
      const { data, error } = await supabaseClient
        .from('alert')
        .select('*')
        .eq('riskState', RiskState.Pending);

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
