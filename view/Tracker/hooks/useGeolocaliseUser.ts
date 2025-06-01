import * as Location from 'expo-location';
import React from 'react';
import MapView, { LatLng } from 'react-native-maps';

export const useGeolocaliseUser = ({
  ref,
  setUserLocation,
}: {
  ref: React.RefObject<MapView | null>;
  setUserLocation: (location: LatLng) => void;
}) => {
  const handleGeolocate = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;
    const location = await Location.getCurrentPositionAsync({});
    setUserLocation({ latitude: location.coords.latitude, longitude: location.coords.longitude });
    ref.current?.animateToRegion({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  };

  React.useEffect(() => {
    (async () => {
      handleGeolocate();
    })();
  }, []);

  return { handleGeolocate };
};
