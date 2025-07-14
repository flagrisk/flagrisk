import * as Notifications from 'expo-notifications';
import { useRouter, usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';

import { useInvalidateNotifications } from '~/view/Notifications/hooks/useNotifications';

export const usePushNotificationHandler = () => {
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);
  const appState = useRef(AppState.currentState);
  const router = useRouter();
  const pathname = usePathname();
  const { invalidateNotifications } = useInvalidateNotifications();

  const navigateToNotificationsIfNeeded = () => {
    invalidateNotifications();
    if (pathname !== '/notifications') {
      router.push('/notifications');
    }
  };

  useEffect(() => {
    // Configure notification behavior
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });

    // Check if app was opened by a notification (when app was completely closed)
    const checkInitialNotification = async () => {
      const lastNotificationResponse = await Notifications.getLastNotificationResponseAsync();
      if (lastNotificationResponse) {
        // Redirect to notification page if app was opened by notification
        navigateToNotificationsIfNeeded();
      }
    };

    // Check for initial notification on mount
    checkInitialNotification();

    // Handle notification received while app is foregrounded
    notificationListener.current = Notifications.addNotificationReceivedListener(
      (_notification) => {
        // Redirect to notification page when a new notification is received while app is open
        navigateToNotificationsIfNeeded();
      }
    );

    // Handle notification response (user tapped notification)
    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      (_response) => {
        // Redirect to notification page when user taps a notification
        navigateToNotificationsIfNeeded();
      }
    );

    // Handle app state changes to detect when app comes to foreground
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        // Optionally, you could check for pending notifications here and redirect if needed
        // For now, do nothing extra
      }
      appState.current = nextAppState;
    };

    const appStateSubscription = AppState.addEventListener('change', handleAppStateChange);

    // Cleanup function
    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
      appStateSubscription?.remove();
    };
  }, [router, pathname, invalidateNotifications]);

  return {
    getLastNotificationResponse: Notifications.getLastNotificationResponseAsync,
    getPresentedNotifications: Notifications.getPresentedNotificationsAsync,
    dismissAllNotifications: Notifications.dismissAllNotificationsAsync,
  };
};
