import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';

import { NetworkTypeWithAvatar } from '../types';

import { NetworkInvitationStatus } from '~/lib/enums/NetworkInvitationStatus';
import { useUser } from '~/lib/hooks/useUser';
import { generateAvatarUrl } from '~/lib/utils/generateAvartar';
import { supabaseClient } from '~/lib/utils/supabaseClient';

export const NETWORK_QUERY_KEY = ['network'];

type UseNetworkParams = {
  status?: NetworkInvitationStatus;
};

export const useNetwork = (params: UseNetworkParams = {}) => {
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

      const query = supabaseClient.from('networks').select('*');

      if (params.status) {
        query.eq('status', params.status);
      } else {
        query.or(`sender_id.eq.${userId},status.eq.${NetworkInvitationStatus.ACCEPTED}`);
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      return data;
    },
  });

  const contactsWithAvatars = useMemo(() => {
    return contacts.map((contact) => ({
      ...contact,
      avatar: generateAvatarUrl(contact.sender_id),
    }));
  }, [contacts]);

  return { contacts: contactsWithAvatars as NetworkTypeWithAvatar[], isLoading };
};

export const useInvalidateNetwork = () => {
  const queryClient = useQueryClient();

  const invalidateNetwork = () => {
    queryClient.invalidateQueries({ queryKey: NETWORK_QUERY_KEY });
  };

  return { invalidateNetwork };
};
