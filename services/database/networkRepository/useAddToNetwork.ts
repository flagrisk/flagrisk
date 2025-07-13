import { useState } from 'react';

import { useInvalidateNetwork } from '../../../view/Network/hooks/useNetwork';

import { supabaseClient } from '~/lib/utils/supabaseClient';

type AddToNetworkMutationParams = {
  emailOrPhone: string;
  peerName: string;
};
export const useAddToNetwork = () => {
  const [isAddingToNextPending, setIsAddingToNextPending] = useState(false);
  const { invalidateNetwork } = useInvalidateNetwork();

  const addToNetwork = async ({ emailOrPhone, peerName }: AddToNetworkMutationParams) => {
    try {
      setIsAddingToNextPending(true);
      const { data, error } = await supabaseClient.rpc('add_to_network', {
        email_or_phone: emailOrPhone,
        peer_name: peerName,
      });

      if (error) {
        throw error;
      }
      invalidateNetwork();

      return data;
    } finally {
      setIsAddingToNextPending(false);
    }
  };

  return { addToNetwork, isAddingToNextPending };
};
