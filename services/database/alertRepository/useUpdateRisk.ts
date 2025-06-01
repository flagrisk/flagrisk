import { useMutation } from '@tanstack/react-query';

import { TablesUpdate } from '~/lib/database.types';
import { supabaseClient } from '~/lib/utils/supabaseClient';
import { useInvalidateAlerts } from '~/view/Tracker/hooks/useAlerts';

export const useUpdateRisk = () => {
  const { invalidateAlerts } = useInvalidateAlerts();

  const { mutate: updateRisk, isPending } = useMutation({
    mutationFn: async ({ id, ...alert }: TablesUpdate<'alert'> & { id: string }) => {
      await supabaseClient.from('alert').update(alert).eq('id', id);
    },
    onSuccess: () => {
      invalidateAlerts();
    },
  });

  return { updateRisk, isPending };
};
