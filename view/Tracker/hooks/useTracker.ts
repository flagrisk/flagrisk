import BottomSheet from '@gorhom/bottom-sheet';
import { useLocalSearchParams } from 'expo-router';
import React, { useState, useRef, useMemo, useEffect } from 'react';
import { Alert } from 'react-native';
import MapView, { LatLng, MapPressEvent } from 'react-native-maps';

import { useGeolocaliseUser } from './useGeolocaliseUser';
import { useSelectedLocation } from './useSelectedLocation';
import { AlertProfilingSheetRef } from '../components/AlertProfilingSheet/AlertProfilingSheet';

import { useCallback } from '~/lib/hooks/useWithConnectionStatusCheck';

export const useTracker = ({ ref }: { ref: React.RefObject<MapView | null> }) => {
  const { showAlertProfiling, lat, lng } = useLocalSearchParams<{
    showAlertProfiling?: string;
    lat?: string;
    lng?: string;
  }>();
  const { selectedLocation, setSelectedLocation, distanceFromDangerZone, dangerLocation } =
    useSelectedLocation();
  const [userLocation, setUserLocation] = useState<LatLng>();
  const { handleGeolocate } = useGeolocaliseUser({ ref, setUserLocation });

  const { withConnectionCheck } = useCallback();

  const [searchValue, setSearchValue] = useState('');
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['50%', '80%'], []);

  const updateSheetRef = useRef<BottomSheet>(null);
  const alertProfilingRef = useRef<AlertProfilingSheetRef>(null);

  // Track if we came from a notification with coordinates
  const cameFromNotification = Boolean(lat && lng);

  // Set initial coordinates from URL parameters
  useEffect(() => {
    if (lat && lng && cameFromNotification) {
      const initialLocation: LatLng = {
        latitude: parseFloat(lat),
        longitude: parseFloat(lng),
      };
      setSelectedLocation(initialLocation);

      // Focus map on the coordinates
      ref.current?.animateToRegion(
        {
          ...initialLocation,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        1000
      );

      // Expand the bottom sheet to show location info
      bottomSheetRef.current?.snapToIndex(0);
    }
  }, [lat, lng, setSelectedLocation, ref, cameFromNotification]);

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
    bottomSheetRef.current?.snapToIndex(0);
  };

  // Polyline between user location and selected location
  const selectedRoute = userLocation && selectedLocation ? [userLocation, selectedLocation] : [];

  const closeUpdateSheet = () => {
    updateSheetRef.current?.close();
  };

  const openUpdateSheet = withConnectionCheck(() => {
    updateSheetRef.current?.expand();
  });

  const openRiskProfilingSheet = withConnectionCheck(() => {
    if (!selectedLocation) {
      Alert.alert('Please select a location on the map');
      return;
    }
    alertProfilingRef.current?.expand();
  });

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
    snapPoints,
    cameFromNotification,
    setSearchValue,
    setSelectedLocation,
    setUserLocation,
    handleMapPress,
    handleGeolocate,
    openUpdateSheet,
    closeUpdateSheet,
    openRiskProfilingSheet,
  };
};
