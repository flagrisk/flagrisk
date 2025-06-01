import { LocationGeocodedAddress } from 'expo-location';
import React, { useMemo, useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { LatLng } from 'react-native-maps';

import { styles } from '../styles';
import { Alert } from '../types';
import { getAddressFromCoords } from '../utils/getAddressFromCoords';

const getAddressLabel = (address: LocationGeocodedAddress) => {
  return `${address.name}, ${address.city}`;
};

export const AddressesCard = ({
  selectedLocation,
  dangerLocation,
}: {
  selectedLocation?: LatLng;
  dangerLocation?: Alert;
}) => {
  const [addressesWithAddress, setAddressesWithAddress] = useState<
    {
      address: LatLng;
      addressName: LocationGeocodedAddress;
    }[]
  >([]);

  const addresses = useMemo(() => {
    if (!selectedLocation || !dangerLocation) return [];
    return [selectedLocation, dangerLocation.coordinates];
  }, [selectedLocation, dangerLocation]);

  useEffect(() => {
    const fetchAddresses = async () => {
      const addressesWithLabels = await Promise.all(
        addresses.map(async (address) => {
          const addressName = await getAddressFromCoords(address);
          return { address, addressName };
        })
      );
      setAddressesWithAddress(addressesWithLabels);
    };

    fetchAddresses();
  }, [addresses]);

  if (addressesWithAddress.length === 0) return null;

  return (
    <View style={styles.addressesContainer}>
      {addressesWithAddress.map(({ addressName }, index) => (
        <View key={index} style={styles.addressRow}>
          <View style={styles.locationMarker}>
            <View style={[styles.markerDot, index === 1 && styles.selectedMarkerDot]} />
          </View>
          <Text style={styles.addressText}>{getAddressLabel(addressName)}</Text>
        </View>
      ))}
      {addresses.length > 1 && <View style={styles.markerLine} />}
    </View>
  );
};
