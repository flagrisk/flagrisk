import { router } from 'expo-router';

import { useUser } from './useUser';
import { Routes } from '../enums/Routes';

export const useWithConnectionStatusCheck = () => {
  const { isConnected } = useUser();

  const handleCallback = (callback: () => void) => () => {
    if (!isConnected) {
      router.navigate(Routes.SIGN_IN);
      return;
    }
    return callback();
  };

  return { handleCallback };
};
