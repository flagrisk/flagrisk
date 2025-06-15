import * as Linking from 'expo-linking';
import { Href, router, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Alert } from 'react-native';

import { supabaseClient } from '~/lib/utils/supabaseClient';

const SIGN_UP_CONFIRMATION_EVENT_TYPE = 'signup';

const urlHashToParams = (url: string) => {
  const urlObj = new URL(url);
  const hash = urlObj.hash.substring(1);
  const params = new URLSearchParams(hash);
  return params;
};

const getSupabaseEventType = (url: string) => {
  const params = urlHashToParams(url);
  return params.get('type');
};

const handleSignupConfirmation = async (url: string) => {
  const params = urlHashToParams(url);
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');

  if (!accessToken || !refreshToken) {
    router.push('/signin');
    return;
  }

  await supabaseClient.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  Alert.alert('Signup confirmation', 'Signup confirmation successful');
};

export const useHandleDeepLink = () => {
  const router = useRouter();

  useEffect(() => {
    const handleDeepLink = (event: Linking.EventType) => {
      if (!event.url) return;

      const eventType = getSupabaseEventType(event.url);

      if (eventType === SIGN_UP_CONFIRMATION_EVENT_TYPE) {
        handleSignupConfirmation(event.url);
        return;
      }

      const parsed = Linking.parse(event.url);

      if (parsed.path) {
        router.replace(parsed.path as Href);
      }
    };

    // Handle deep links when app is already open
    const subscription = Linking.addEventListener('url', handleDeepLink);

    return () => {
      subscription.remove();
    };
  }, []);
};
