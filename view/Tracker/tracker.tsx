import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { LucidePencil } from 'lucide-react-native';
import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MapView, { LatLng, Marker, Polyline } from 'react-native-maps';

import { RiskImages } from './RiskImages';
import { RiskUpdateSheet } from './RiskUpdateSheet';
import { AddressesCard } from './components/AddressesCard';
import { AlertProfilingSheet } from './components/AlertProfilingSheet/AlertProfilingSheet';
import {
  RiskTypeDescriptions,
  SeverityTypeLabels,
} from './components/AlertProfilingSheet/constants';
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
    openUpdateSheet,
    selectedRoute,
    bottomSheetRef,
    updateSheetRef,
    alertProfilingRef,
    snapPoints,
    dangerLocation,
    closeUpdateSheet,
    openRiskProfilingSheet,
    cameFromNotification,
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
      <SearchBar
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        cameFromNotification={cameFromNotification}
      />
      {/* Map */}
      <MapView
        ref={mapRef}
        style={styles.map}
        showsUserLocation
        showsMyLocationButton={false}
        zoomEnabled
        scrollEnabled
        rotateEnabled
        pitchEnabled
        onPress={handleMapPress}>
        {selectedRoute.length === 2 && (
          <Polyline coordinates={selectedRoute} strokeColor="#cba" strokeWidth={5} />
        )}
        {dangerLocation?.coordinates && (
          <Marker key={dangerLocation.id} coordinate={dangerLocation.coordinates} pinColor="red" />
        )}
        {selectedLocation && <Marker coordinate={selectedLocation} pinColor="blue" />}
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
        {/* Special marker for notification position */}
        {cameFromNotification && selectedLocation && (
          <Marker
            coordinate={selectedLocation}
            pinColor="red"
            title="Panic Situation Location"
            description="Location from panic notification"
          />
        )}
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
        enableOverDrag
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
                <TouchableOpacity
                  style={styles.expandButton}
                  onPress={() => {
                    bottomSheetRef?.current?.snapToIndex(2);
                  }}>
                  <MaterialCommunityIcons name="arrow-up" size={16} color="#BAC84C" />
                </TouchableOpacity>
              </View>
              <View style={styles.addressesContainer}>
                <TouchableOpacity style={styles.updateButton} onPress={openUpdateSheet}>
                  <Text style={styles.updateText}>Update</Text>
                </TouchableOpacity>

                <AddressesCard
                  selectedLocation={selectedLocation}
                  dangerLocation={dangerLocation}
                />
                <Text style={styles.riskDescription}>
                  {RiskTypeDescriptions[dangerLocation?.risk]}
                </Text>
                <RiskImages images={dangerLocation.medias} />
              </View>
            </>
          ) : (
            <>
              <View style={styles.noRiskContainer}>
                <Text style={styles.noRiskText}>No risk flagged</Text>
              </View>
              <View style={styles.addressesContainer}>
                <AddressesCard
                  selectedLocation={selectedLocation}
                  dangerLocation={dangerLocation}
                />
              </View>
            </>
          )}
        </BottomSheetView>
      </BottomSheet>

      <RiskUpdateSheet
        bottomSheetRef={updateSheetRef}
        onClose={closeUpdateSheet}
        alert={dangerLocation}
      />

      <AlertProfilingSheet ref={alertProfilingRef} coordinates={selectedLocation} />
    </View>
  );
};
