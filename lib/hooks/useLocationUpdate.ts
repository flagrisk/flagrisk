import * as Location from 'expo-location';
import { useCallback, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const useLocationUpdate = (userId?: string) => {
  const updateUserLocation = useCallback(async (targetUserId: string) => {
    if (!targetUserId) return;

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
          user_id: targetUserId,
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

  useEffect(() => {
    if (!userId) return;

    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active') {
        updateUserLocation(userId);
      }
    };

    // Listen for app state changes
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription?.remove();
    };
  }, [userId, updateUserLocation]);

  return { updateUserLocation };
};
