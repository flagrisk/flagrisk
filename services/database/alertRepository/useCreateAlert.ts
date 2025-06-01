import { useMutation } from '@tanstack/react-query';

import { TablesInsert } from '~/lib/database.types';
import { supabaseClient } from '~/lib/utils/supabaseClient';
import { useInvalidateAlerts } from '~/view/Tracker/hooks/useAlerts';

export const useCreateAlert = () => {
  const { invalidateAlerts } = useInvalidateAlerts();

  const { mutate: createAlert, isPending } = useMutation({
    mutationFn: async (alert: TablesInsert<'alert'>) => {
      const response = await supabaseClient.from('alert').insert(alert).select();
      return response.data;
    },
    onSuccess: () => {
      invalidateAlerts();
    },
  });

  return { createAlert, isPending };
};
