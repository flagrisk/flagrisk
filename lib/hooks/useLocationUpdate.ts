import * as Location from 'expo-location';
import { useCallback, useEffect, useRef } from 'react';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const useLocationUpdate = (userId?: string) => {
  const locationSubscriptionRef = useRef<Location.LocationSubscription | null>(null);

  const updateUserLocation = useCallback(
    async (position: Location.LocationObject) => {
      if (!userId) return;

      try {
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
    },
    [userId]
  );

  const startLocationWatching = useCallback(async () => {
    if (!userId) return;

    try {
      // Check current permission status first
      const { status: existingStatus } = await Location.getForegroundPermissionsAsync();

      let permissionStatus = existingStatus;

      // Only request permission if not already granted
      if (existingStatus !== 'granted') {
        const { status } = await Location.requestForegroundPermissionsAsync();
        permissionStatus = status;
      }

      if (permissionStatus !== 'granted') {
        return;
      }

      // Stop existing subscription if any
      if (locationSubscriptionRef.current) {
        locationSubscriptionRef.current.remove();
        locationSubscriptionRef.current = null;
      }

      // Start watching position
      locationSubscriptionRef.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 300_000, // Update every 5 minutes
          distanceInterval: 100, // Update if moved 100 meters
        },
        (position) => {
          updateUserLocation(position);
        },
        (error) => {
          console.error('Location watching error:', error);
        }
      );
    } catch (error) {
      console.error('Error starting location watching:', error);
    }
  }, [userId, updateUserLocation]);

  useEffect(() => {
    if (!userId) return;

    // Start watching location
    startLocationWatching();

    // Cleanup on unmount
    return () => {
      if (locationSubscriptionRef.current) {
        locationSubscriptionRef.current.remove();
        locationSubscriptionRef.current = null;
      }
    };
  }, [userId, startLocationWatching]);

  return { updateUserLocation, startLocationWatching };
};
