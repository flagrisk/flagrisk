import * as Location from 'expo-location';
import { useCallback, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const useLocationUpdate = (userId?: string) => {
  const updateUserLocation = useCallback(async (userId: string) => {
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
  }, []);

  // Handle app state changes (foreground/background)
  const handleAppStateChange = useCallback(
    (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active' && userId) {
        // App came to foreground and user is authenticated
        updateUserLocation(userId);
      }
    },
    [userId, updateUserLocation]
  );

  useEffect(() => {
    // Listen for app state changes
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription?.remove();
    };
  }, [handleAppStateChange]);

  return { updateUserLocation };
};
