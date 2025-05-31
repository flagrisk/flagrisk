import { useState, useEffect } from 'react';

import { getItem, setItem } from '../../services/localStorage/localStorage';
import { WelcomeScreenStatus } from '../enums/WelcomeScreenStatus';

const WELCOME_SCREENS_KEY = 'WELCOME_SCREENS_STATUS_KEY';

export const useWelcomeScreensStatus = () => {
  const [welcomeScreensStatus, setWelcomeScreensStatus] = useState<WelcomeScreenStatus | undefined>(
    undefined
  );

  useEffect(() => {
    const loadStatus = async () => {
      const status = await getItem(WELCOME_SCREENS_KEY);
      if (status !== null) {
        setWelcomeScreensStatus(status);
      }
    };
    loadStatus();
  }, []);

  const setWelcomeScreensAsSeen = async () => {
    await setItem(WELCOME_SCREENS_KEY, WelcomeScreenStatus.SEEN);
    setWelcomeScreensStatus(WelcomeScreenStatus.SEEN);
  };

  const resetWelcomeScreensStatus = async () => {
    await setItem(WELCOME_SCREENS_KEY, WelcomeScreenStatus.NOT_SEEN);
    setWelcomeScreensStatus(WelcomeScreenStatus.NOT_SEEN);
  };

  return { welcomeScreensStatus, setWelcomeScreensAsSeen, resetWelcomeScreensStatus };
};
