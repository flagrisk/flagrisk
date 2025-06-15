import { useMutation } from '@tanstack/react-query';

import { NetworkInvitationStatus } from '~/lib/enums/NetworkInvitationStatus';
import { supabaseClient } from '~/lib/utils/supabaseClient';
import { useInvalidateNetwork } from '~/view/Network/hooks/useNetwork';
import { useInvalidateNotifications } from '~/view/Notifications/hooks/useNotifications';

type UpdateNetworkStatusParams = {
  senderId: string;
  status: NetworkInvitationStatus;
};

export const useUpdateNetworkStatus = () => {
  const { invalidateNetwork } = useInvalidateNetwork();
  const { invalidateNotifications } = useInvalidateNotifications();

  return useMutation({
    mutationFn: async ({ senderId, status }: UpdateNetworkStatusParams) => {
      const { data, error } = await supabaseClient
        .from('networks')
        .update({ status })
        .eq('sender_id', senderId)
        .select()
        .single();

      if (error) {
        throw error;
      }

      return data;
    },
    onSuccess: () => {
      invalidateNetwork();
      invalidateNotifications();
    },
  });
};
