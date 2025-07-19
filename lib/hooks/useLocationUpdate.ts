import * as Location from 'expo-location';
import { useCallback, useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const useLocationUpdate = (userId?: string) => {
  const appStateRef = useRef(AppState.currentState);

  const updateUserLocation = useCallback(async () => {
    if (!userId) return;

    try {
      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.warn('Location permission denied');
        return;
      }

      // Get current position
      const position = await Location.getCurrentPositionAsync({});

      // Send to database
      const { error } = await supabaseClient.from('user_localization').upsert(
        {
          user_id: userId,
          location: `(${position.coords.longitude}, ${position.coords.latitude})`,
        },
        { onConflict: 'user_id' }
      );

      if (error) {
        console.error('Error updating user location:', error);
      }
    } catch (error) {
      console.error('Error updating user location:', error);
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      // Only update location when coming from background/inactive to active
      if (appStateRef.current.match(/inactive|background/) && nextAppState === 'active') {
        updateUserLocation();
      }
      appStateRef.current = nextAppState;
    };

    // Listen for app state changes
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription?.remove();
    };
  }, [userId, updateUserLocation]);

  return { updateUserLocation };
};
