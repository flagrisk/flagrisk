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

const getPeerId = ({
  currentUserId,
  senderId,
  targetId,
}: {
  currentUserId: string;
  senderId: string;
  targetId: string;
}) => {
  if (senderId === currentUserId) {
    return targetId;
  }
  return senderId;
};

const getPeerName = ({
  currentUserId,
  senderId,
  senderName,
  targetName,
}: {
  currentUserId: string;
  senderId: string;
  senderName: string;
  targetName: string;
}) => {
  if (senderId === currentUserId) {
    return targetName;
  }
  return senderName;
};

export const useNetwork = (params: UseNetworkParams = {}) => {
  const { user } = useUser();
  const userId = user?.id ?? '';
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

  const contactsWithAvatarsAndPeerId = useMemo(() => {
    return contacts.map((contact) => {
      const peerId = getPeerId({
        currentUserId: userId,
        senderId: contact.sender_id,
        targetId: contact.target_id,
      });
      const peerName = getPeerName({
        currentUserId: userId,
        senderId: contact.sender_id,
        senderName: contact.sender_name,
        targetName: contact.target_name,
      });
      const avatar = generateAvatarUrl(peerName);
      return {
        ...contact,
        peerId,
        peerName,
        avatar,
      };
    });
  }, [contacts]);

  const contactsWithNames = useMemo(() => {
    const map: Record<string, string> = {};
    contactsWithAvatarsAndPeerId.forEach(({ peerId, peerName }) => {
      map[peerId] = peerName;
    });
    return map;
  }, [contactsWithAvatarsAndPeerId]);

  return {
    contacts: contactsWithAvatarsAndPeerId as NetworkTypeWithAvatar[],
    contactsWithNames,
    isLoading,
  };
};

export const useInvalidateNetwork = () => {
  const queryClient = useQueryClient();

  const invalidateNetwork = () => {
    queryClient.invalidateQueries({ queryKey: NETWORK_QUERY_KEY });
  };

  return { invalidateNetwork };
};
