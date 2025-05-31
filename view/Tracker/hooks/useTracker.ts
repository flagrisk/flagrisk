import BottomSheet from '@gorhom/bottom-sheet';
import * as Location from 'expo-location';
import { useLocalSearchParams } from 'expo-router';
import React, { useState, useRef, useMemo } from 'react';
import { Alert, Platform } from 'react-native';
import MapView, { Camera, LatLng, MapPressEvent } from 'react-native-maps';

import { AlertProfilingSheetRef } from '../components/AlertProfilingSheet/AlertProfilingSheet';
import { getDistance } from '../utils/getDistance';

export const useTracker = () => {
  const { showAlertProfiling } = useLocalSearchParams<{ showAlertProfiling?: string }>();
  const [selectedLocation, setSelectedLocation] = useState<LatLng>();
  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [riskInfo, setRiskInfo] = useState<{
    risk: boolean;
    severity?: string;
    type?: string;
  } | null>(null);
  const [distance, setDistance] = useState<number | null>(null);
  const [searchValue, setSearchValue] = useState('');
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['30%'], []);
  const mapRef = useRef<MapView>(null);

  const [dangerLocation, setDangerLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [addresses] = useState(['144 Brought Ave, Broomfield', '800 E 180H St, The Brone']);
  const updateSheetRef = useRef<BottomSheet>(null);
  const alertProfilingRef = useRef<AlertProfilingSheetRef>(null);

  // Get user location on mount
  React.useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      const location = await Location.getCurrentPositionAsync({});
      const newLocation = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
      setUserLocation(newLocation);
      // Animate to user location when first loaded
      mapRef.current?.animateToRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      });
    })();
  }, []);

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

    // Randomly determine risk (50% chance)
    const risk = Math.random() < 0.5;

    if (risk) {
      // Create a nearby danger point with random offset (between 100-300 meters)
      const randomOffset = () => Math.random() * 0.002 + 0.001; // approximately 100-300 meters
      const dangerPoint = {
        latitude: coordinate.latitude + (Math.random() > 0.5 ? randomOffset() : -randomOffset()),
        longitude: coordinate.longitude + (Math.random() > 0.5 ? randomOffset() : -randomOffset()),
      };
      setDangerLocation(dangerPoint);

      // Calculate distance between selected location and danger zone
      const dist = getDistance(
        coordinate.latitude,
        coordinate.longitude,
        dangerPoint.latitude,
        dangerPoint.longitude
      );
      setDistance(dist);
      setRiskInfo({ risk: true, severity: 'High', type: 'Rain Flood' });
    } else {
      setDangerLocation(null);
      setDistance(null);
      setRiskInfo({ risk: false });
    }

    // Expand the bottom sheet
    bottomSheetRef.current?.expand();
  };

  // Polyline between user location and selected location
  const selectedRoute = userLocation && selectedLocation ? [userLocation, selectedLocation] : [];

  // Center map on user location
  const handleGeolocate = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;
    const location = await Location.getCurrentPositionAsync({});
    setUserLocation({ latitude: location.coords.latitude, longitude: location.coords.longitude });
    mapRef.current?.animateToRegion({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  };

  const handleZoomIn = () => {
    mapRef.current?.getCamera().then((cam: Camera) => {
      if (Platform.OS === 'android') {
        if (cam.zoom !== undefined) {
          cam.zoom += 1;
        }
      } else {
        if (cam.altitude !== undefined) {
          cam.altitude /= 2;
        }
      }
      mapRef.current?.animateCamera(cam);
    });
  };

  const handleZoomOut = () => {
    mapRef.current?.getCamera().then((cam: Camera) => {
      if (Platform.OS === 'android') {
        if (cam.zoom !== undefined) {
          cam.zoom -= 1;
        }
      } else {
        if (cam.altitude !== undefined) {
          cam.altitude *= 2;
        }
      }
      mapRef.current?.animateCamera(cam);
    });
  };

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
    riskInfo,
    distance,
    searchValue,
    setSearchValue,
    setDangerLocation,
    setDistance,
    setRiskInfo,
    setSelectedLocation,
    setUserLocation,
    handleMapPress,
    handleGeolocate,
    handleZoomIn,
    handleZoomOut,
    handleUpdate,
    handleUpdateConfirm,
    handleUpdateCancel,
    mapRef,
    selectedRoute,
    bottomSheetRef,
    updateSheetRef,
    alertProfilingRef,
    addresses,
    dangerLocation,
    snapPoints,
    openRiskProfilingSheet,
  };
};
