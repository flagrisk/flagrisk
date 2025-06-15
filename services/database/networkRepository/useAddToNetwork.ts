import { useState } from 'react';

import { supabaseClient } from '~/lib/utils/supabaseClient';

type AddToNetworkMutationParams = {
  emailOrPhone: string;
};
export const useAddToNetwork = () => {
  const [isAddingToNextPending, setIsAddingToNextPending] = useState(false);

  const addToNetwork = async ({ emailOrPhone }: AddToNetworkMutationParams) => {
    try {
      setIsAddingToNextPending(true);
      const { data, error } = await supabaseClient.rpc('add_to_network', {
        email_or_phone: emailOrPhone,
      });

      if (error) {
        return undefined;
      }

      return data;
    } finally {
      setIsAddingToNextPending(false);
    }
  };

  return { addToNetwork, isAddingToNextPending };
};
