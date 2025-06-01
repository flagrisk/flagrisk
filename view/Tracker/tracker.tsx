import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { LucidePencil } from 'lucide-react-native';
import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MapView, { LatLng, Marker, Polyline } from 'react-native-maps';

import { RiskUpdateSheet } from './RiskUpdateSheet';
import { AlertProfilingSheet } from './components/AlertProfilingSheet/AlertProfilingSheet';
import { SeverityTypeLabels } from './components/AlertProfilingSheet/constants';
import { getDistanceLabel } from './components/AlertProfilingSheet/utils/getDistanceLabel';
import { SearchBar } from './components/SearchBar';
import { useAlerts } from './hooks/useAlerts';
import { useTracker } from './hooks/useTracker';
import { useZoom } from './hooks/useZoom';
import { styles } from './styles';

export const Tracker = () => {
  const mapRef = useRef<MapView>(null);

  const {
    selectedLocation,
    distanceFromDangerZone,
    searchValue,
    setSearchValue,
    setSelectedLocation,
    handleMapPress,
    handleGeolocate,
    handleUpdate,
    handleUpdateConfirm,
    handleUpdateCancel,
    selectedRoute,
    bottomSheetRef,
    updateSheetRef,
    alertProfilingRef,
    addresses,
    snapPoints,
    dangerLocation,
    openRiskProfilingSheet,
  } = useTracker({
    ref: mapRef,
  });

  const { handleZoomIn, handleZoomOut } = useZoom({ ref: mapRef });

  const { alerts } = useAlerts();

  useEffect(() => {
    handleGeolocate();
  }, [alerts]);

  return (
    <View style={styles.wrapper}>
      {/* Header and Search Bar Container */}
      <SearchBar searchValue={searchValue} setSearchValue={setSearchValue} />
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
        {dangerLocation?.coordinates && (
          <Marker coordinate={dangerLocation.coordinates} pinColor="red" />
        )}
        {alerts.map((alert) => (
          <Marker
            onPress={() => {
              setSelectedLocation(alert.coordinates as LatLng);
            }}
            key={alert.id}
            coordinate={alert.coordinates as LatLng}
            pinColor="orange"
          />
        ))}
      </MapView>
      {/* Floating Buttons */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fab} onPress={openRiskProfilingSheet}>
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
          setSelectedLocation(undefined);
        }}
        style={{ zIndex: 4000 }}>
        <BottomSheetView style={styles.sheetContainer}>
          <View style={styles.backgroundGradient} />
          {dangerLocation?.risk ? (
            <>
              <View style={styles.riskContainer}>
                <View style={styles.riskInfoContainer}>
                  <Text style={styles.riskTitle}>{getDistanceLabel(distanceFromDangerZone)}</Text>
                  <View style={styles.severityRow}>
                    <View style={styles.severityIconContainer}>
                      <Ionicons name="videocam" size={13} color="#BAC84C" />
                    </View>
                    <Text style={styles.severityText}>
                      Severity: {SeverityTypeLabels[dangerLocation.severity]}
                    </Text>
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

      <AlertProfilingSheet ref={alertProfilingRef} coordinates={selectedLocation} />
    </View>
  );
};
