import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import * as Location from 'expo-location';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LucidePencil } from 'lucide-react-native';
import React, { useState, useRef, useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import MapView, { Marker, Polyline, Camera } from 'react-native-maps';

import { RiskUpdateSheet } from './RiskUpdateSheet';
import { AlertProfilingSheet, AlertProfilingSheetRef } from './components/AlertProfilingSheet';
import { getDistance } from './utils/getDistance';

export const Tracker = () => {
  const { showAlertProfiling } = useLocalSearchParams<{ showAlertProfiling?: string }>();
  const [selectedLocation, setSelectedLocation] = useState<{
    latitude: number;
    longitude: number;
    name?: string;
  } | null>(null);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(
    null
  );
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
  const router = useRouter();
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
  const handleMapPress = (event: any) => {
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

  return (
    <View style={styles.wrapper}>
      {/* Header and Search Bar Container */}
      <View style={styles.topBarContainer}>
        {/* Header/Search Bar */}
        <View style={styles.headerBar}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.searchBarBlack}>
          <Ionicons name="search" size={22} color="#fff" style={{ marginRight: 10 }} />
          <TextInput
            style={styles.searchInputBlack}
            placeholder="Search any location, risk level"
            placeholderTextColor="#fff"
            value={searchValue}
            onChangeText={setSearchValue}
          />
        </View>
      </View>
      {/* Map */}
      <MapView
        ref={mapRef}
        style={styles.map}
        showsUserLocation
        showsMyLocationButton
        zoomEnabled
        scrollEnabled
        rotateEnabled
        pitchEnabled
        onPress={handleMapPress}>
        {selectedRoute.length === 2 && (
          <Polyline coordinates={selectedRoute} strokeColor="#cba" strokeWidth={5} />
        )}
        {selectedLocation && <Marker coordinate={selectedLocation} pinColor="blue" />}
        {dangerLocation && <Marker coordinate={dangerLocation} pinColor="red" />}
      </MapView>
      {/* Floating Buttons */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab} onPress={() => alertProfilingRef.current?.expand()}>
          <LucidePencil size={24} color="#151516" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.fab} onPress={handleGeolocate}>
          <Ionicons name="locate" size={24} color="#151516" />
        </TouchableOpacity>
        <View style={[styles.fab, { height: 74, backgroundColor: '#BAC84C', borderRadius: 25 }]}>
          <TouchableOpacity style={styles.zoomButton} onPress={handleZoomIn}>
            <Ionicons name="add" size={20} color="#151516" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.zoomButton} onPress={handleZoomOut}>
            <Ionicons name="remove" size={20} color="#151516" />
          </TouchableOpacity>
        </View>
      </View>
      {/* Unified BottomSheet for risk/no-risk info */}
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={-1}
        enablePanDownToClose
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.modalIndicator}
        onClose={() => {
          bottomSheetRef.current?.close();
          setDangerLocation(null);
          setDistance(null);
          setRiskInfo(null);
          setSelectedLocation(null);
        }}
        style={{ zIndex: 4000 }}>
        <BottomSheetView style={styles.sheetContainer}>
          <View style={styles.backgroundGradient} />
          {riskInfo?.risk ? (
            <>
              <View style={styles.riskContainer}>
                <View style={styles.riskInfoContainer}>
                  <Text style={styles.riskTitle}>
                    You are {distance ? distance.toFixed(2) : '--'} km from a risk situation
                  </Text>
                  <View style={styles.severityRow}>
                    <View style={styles.severityIconContainer}>
                      <Ionicons name="videocam" size={13} color="#BAC84C" />
                    </View>
                    <Text style={styles.severityText}>Severity: High</Text>
                  </View>
                </View>
                <View style={styles.expandButton}>
                  <MaterialCommunityIcons name="arrow-up" size={16} color="#BAC84C" />
                </View>
              </View>
              <View style={styles.addressesContainer}>
                {addresses.map((address, index) => (
                  <View key={index} style={styles.addressRow}>
                    <View style={styles.locationMarker}>
                      <View style={[styles.markerDot, index === 1 && styles.selectedMarkerDot]} />
                    </View>
                    <Text style={styles.addressText}>{address}</Text>
                  </View>
                ))}
                {addresses.length > 1 && <View style={styles.markerLine} />}
                <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
                  <Text style={styles.updateText}>Update</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <View style={styles.noRiskContainer}>
                <Text style={styles.noRiskText}>No risk flagged</Text>
              </View>
              <View style={styles.addressesContainer}>
                {addresses.map((address, index) => (
                  <View key={index} style={styles.addressRow}>
                    <View style={styles.locationMarker}>
                      <View style={[styles.markerDot, index === 1 && styles.selectedMarkerDot]} />
                    </View>
                    <Text style={styles.addressText}>{address}</Text>
                  </View>
                ))}
                {addresses.length > 1 && <View style={styles.markerLine} />}
              </View>
            </>
          )}
        </BottomSheetView>
      </BottomSheet>

      <RiskUpdateSheet
        bottomSheetRef={updateSheetRef}
        onClose={() => updateSheetRef.current?.close()}
        onUpdate={handleUpdateConfirm}
        onCancel={handleUpdateCancel}
      />

      <AlertProfilingSheet ref={alertProfilingRef} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#000',
    position: 'relative',
  },
  topBarContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 2000,
    paddingTop: 24,
    paddingHorizontal: 0,
    backgroundColor: 'transparent',
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    zIndex: 1000,
    paddingHorizontal: 0,
    height: 64,
    backgroundColor: 'transparent',
  },
  backButton: {
    marginLeft: 12,
    marginRight: 0,
    zIndex: 21,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBarBlack: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    borderRadius: 24,
    height: 56,
    marginLeft: 8,
    marginRight: 16,
    marginTop: 0,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 1001,
  },
  searchInputBlack: {
    flex: 1,
    color: '#fff',
    fontSize: 18,
    paddingVertical: 0,
  },
  map: {
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  fabContainer: {
    position: 'absolute',
    right: 24,
    top: 200,
    flexDirection: 'column',
    gap: 8,
    zIndex: 10,
  },
  fab: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#BAC84C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 7.5,
    elevation: 4,
  },
  fabText: {
    fontSize: 24,
    color: '#151516',
  },
  bottomSheetBackground: {
    backgroundColor: '#18191A',
  },
  modalIndicator: {
    width: 36,
    height: 3,
    backgroundColor: '#A8A8A8',
    borderRadius: 3,
    marginTop: 8,
  },
  sheetContainer: {
    flex: 1,
    padding: 0,
  },
  riskContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(149, 149, 149, 0.13)',
    padding: 10,
    paddingHorizontal: 16,
    height: 73,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  riskInfoContainer: {
    gap: 10,
  },
  riskTitle: {
    color: '#959595',
    fontSize: 16,
  },
  severityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  severityIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: '#BAC84C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  severityText: {
    color: '#6B6B6B',
    fontSize: 16,
  },
  expandButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BAC84C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noRiskContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(149, 149, 149, 0.13)',
    padding: 10,
    paddingHorizontal: 16,
    height: 38,
    alignItems: 'center',
  },
  noRiskText: {
    color: '#959595',
    fontSize: 16,
    marginLeft: 9,
  },
  addressesContainer: {
    padding: 16,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  locationMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#A1A1A1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  markerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  selectedMarkerDot: {
    backgroundColor: '#000',
  },
  addressText: {
    color: '#fff',
    fontSize: 16,
  },
  markerLine: {
    width: 1,
    height: 15,
    backgroundColor: '#D3D3D3',
    position: 'absolute',
    left: 26,
    top: 30,
  },
  updateButton: {
    backgroundColor: '#007AFF',
    borderRadius: 19,
    paddingVertical: 2,
    paddingHorizontal: 12,
    alignSelf: 'flex-end',
    marginRight: 16,
    marginTop: -10,
  },
  updateText: {
    color: '#000',
    fontSize: 16,
  },
  zoomButton: {
    width: 30,
    height: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 3,
  },
  backgroundGradient: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.38,
    backgroundColor: 'rgba(35, 42, 58, 0.72)',
  },
});
