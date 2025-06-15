import { useQuery } from '@tanstack/react-query';
import { LatLng } from 'react-native-maps';

import { Tables } from '~/lib/database.types';
import { supabaseClient } from '~/lib/utils/supabaseClient';

export const ALERT_DETAILS_QUERY_KEY = (alertId: string | null) => ['alert', alertId];

type AlertDetails = Tables<'alert'> & {
  coordinates: LatLng;
};

export const useAlertDetails = (alertId: string | null) => {
  const { data, isLoading } = useQuery({
    enabled: !!alertId,
    queryKey: ALERT_DETAILS_QUERY_KEY(alertId),
    queryFn: async () => {
      if (!alertId) {
        return null;
      }

      const { data, error } = await supabaseClient
        .from('alert')
        .select('*')
        .eq('id', alertId)
        .maybeSingle();

      if (error) {
        throw error;
      }

      return data;
    },
  });

  return { alert: data as AlertDetails, isLoading };
};
