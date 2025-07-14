import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';

import { useAuthContext } from '../Context/Auth';
import { supabaseClient } from '../utils/supabaseClient';

export const registerForPushNotificationsAsync = async (user: any) => {
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert('Failed to get push token!');
      return;
    }
    const token = (await Notifications.getExpoPushTokenAsync()).data;

    // Add this: upsert the token to Supabase
    if (user && user.id && token) {
      const { error } = await supabaseClient.from('user_push_notif_token').upsert(
        {
          user_id: user.id,
          expo_token: token,
        },
        { onConflict: 'expo_token' }
      );

      if (error) {
        console.error('Error upserting user push notif token:', error);
      }
    }

    return token;
  } else {
    alert('Must use physical device for Push Notifications');
  }
};

export function useUser() {
  const { user, loading, refreshUser, isConnected } = useAuthContext();

  useEffect(() => {
    if (user?.id) {
      registerForPushNotificationsAsync(user);
    }
  }, [user?.id]);

  return { user, loading, refreshUser, isConnected };
}
