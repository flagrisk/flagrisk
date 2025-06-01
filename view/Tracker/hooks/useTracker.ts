import BottomSheet from '@gorhom/bottom-sheet';
import { useLocalSearchParams } from 'expo-router';
import React, { useState, useRef, useMemo } from 'react';
import { Alert } from 'react-native';
import MapView, { LatLng, MapPressEvent } from 'react-native-maps';

import { useGeolocaliseUser } from './useGeolocaliseUser';
import { useSelectedLocation } from './useSelectedLocation';
import { AlertProfilingSheetRef } from '../components/AlertProfilingSheet/AlertProfilingSheet';

export const useTracker = ({ ref }: { ref: React.RefObject<MapView | null> }) => {
  const { showAlertProfiling } = useLocalSearchParams<{ showAlertProfiling?: string }>();
  const { selectedLocation, setSelectedLocation, distanceFromDangerZone, dangerLocation } =
    useSelectedLocation();
  const [userLocation, setUserLocation] = useState<LatLng>();
  const { handleGeolocate } = useGeolocaliseUser({ ref, setUserLocation });

  const [searchValue, setSearchValue] = useState('');
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['30%'], []);

  const [addresses] = useState(['144 Brought Ave, Broomfield', '800 E 180H St, The Brone']);
  const updateSheetRef = useRef<BottomSheet>(null);
  const alertProfilingRef = useRef<AlertProfilingSheetRef>(null);

  // Show alert profiling sheet when navigated from Alarm card
  React.useEffect(() => {
    if (showAlertProfiling === 'true') {
      alertProfilingRef.current?.expand();
    }
  }, [showAlertProfiling]);

  // When a location is selected on the map
  const handleMapPress = (event: MapPressEvent) => {
    const { coordinate } = event.nativeEvent;
    setSelectedLocation(coordinate);

    // Expand the bottom sheet
    bottomSheetRef.current?.expand();
  };

  // Polyline between user location and selected location
  const selectedRoute = userLocation && selectedLocation ? [userLocation, selectedLocation] : [];

  // Center map on user location

  const handleUpdate = () => {
    // Close the current sheet and open the update sheet
    bottomSheetRef.current?.close();
    updateSheetRef.current?.expand();
  };

  const handleUpdateConfirm = () => {
    updateSheetRef.current?.close();
    // Add your update logic here
  };

  const handleUpdateCancel = () => {
    updateSheetRef.current?.close();
    bottomSheetRef.current?.expand();
  };

  const openRiskProfilingSheet = () => {
    if (!selectedLocation) {
      Alert.alert('Please select a location on the map');
      return;
    }
    alertProfilingRef.current?.expand();
  };

  return {
    selectedLocation,
    userLocation,
    distanceFromDangerZone,
    searchValue,
    dangerLocation,
    selectedRoute,
    bottomSheetRef,
    updateSheetRef,
    alertProfilingRef,
    addresses,
    snapPoints,
    setSearchValue,
    setSelectedLocation,
    setUserLocation,
    handleMapPress,
    handleGeolocate,
    handleUpdate,
    handleUpdateConfirm,
    handleUpdateCancel,
    openRiskProfilingSheet,
  };
};
