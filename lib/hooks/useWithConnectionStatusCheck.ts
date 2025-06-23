import { router } from 'expo-router';

import { useUser } from './useUser';
import { Routes } from '../enums/Routes';

export const useCallback = () => {
  const { isConnected } = useUser();

  const withConnectionCheck = (callback: () => void) => () => {
    if (!isConnected) {
      router.navigate(Routes.SIGN_IN);
      return;
    }
    return callback();
  };

  return { withConnectionCheck };
};
