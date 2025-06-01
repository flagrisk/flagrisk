import * as Location from 'expo-location';
import { LatLng } from 'react-native-maps';

export const getAddressFromCoords = async (coordinates: LatLng) => {
  const [address] = await Location.reverseGeocodeAsync({
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
  });
  return address;
};
