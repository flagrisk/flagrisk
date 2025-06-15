import { LocationGeocodedAddress } from 'expo-location';

export const getAddressLabel = (address: LocationGeocodedAddress | null) => {
  if (!address) return '-';
  return `${address.name}, ${address.city}`;
};
