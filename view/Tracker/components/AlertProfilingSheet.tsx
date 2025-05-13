import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { useCallback, useMemo, forwardRef, useImperativeHandle, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import {
  RiskSelectionSheet,
  RiskSelectionSheetRef,
} from '../../AlertProfiling/components/RiskSelectionSheet';

type RiskOption = {
  id: string;
  label: string;
  description: string;
};

export type AlertProfilingSheetRef = {
  expand: () => void;
  collapse: () => void;
};

export const AlertProfilingSheet = forwardRef<AlertProfilingSheetRef>((_, ref) => {
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  const riskSelectionRef = useRef<RiskSelectionSheetRef>(null);
  const [selectedRisk, setSelectedRisk] = React.useState<RiskOption | null>(null);
  const snapPoints = useMemo(() => ['90%'], []);

  useImperativeHandle(ref, () => ({
    expand: () => {
      bottomSheetRef.current?.present();
    },
    collapse: () => {
      bottomSheetRef.current?.dismiss();
    },
  }));

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleRiskSelect = (risk: RiskOption) => {
    setSelectedRisk(risk);
  };

  return (
    <>
      <BottomSheetModal
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.bottomSheetBackground}>
        <BottomSheetView style={styles.container}>
          <Text style={styles.title}>Alert Profiling</Text>

          {/* Content */}
          <View style={styles.content}>
            {/* Risk Situation */}
            <View style={styles.section}>
              <View style={styles.labelContainer}>
                <Text style={styles.label}>Risk Situation</Text>
                <Text style={styles.subLabel}>The Risk Flagged Will Be Seen Publicly</Text>
              </View>
              <TouchableOpacity
                style={[styles.selectButton, selectedRisk && styles.selectedButton]}
                onPress={() => riskSelectionRef.current?.expand()}>
                <Text style={[styles.selectButtonText, selectedRisk && styles.selectedButtonText]}>
                  {selectedRisk ? selectedRisk.label : 'Select risk'}
                </Text>
                <Ionicons
                  name="chevron-down"
                  size={16}
                  color={selectedRisk ? '#BAC84C' : '#3D3D3D'}
                />
              </TouchableOpacity>
            </View>

            {/* Risk Severity */}
            <View style={styles.section}>
              <Text style={styles.label}>Risk Severity</Text>
              <TouchableOpacity style={styles.selectButton}>
                <Text style={styles.selectButtonText}>Select severity</Text>
                <Ionicons name="chevron-down" size={16} color="#3D3D3D" />
              </TouchableOpacity>
            </View>

            {/* Select Recipient */}
            <View style={styles.section}>
              <View style={styles.labelContainer}>
                <Text style={styles.label}>Select Recipient</Text>
                <Text style={styles.subLabel}>Want to send to your network (Optional)?</Text>
              </View>
              <TouchableOpacity style={styles.selectButton}>
                <Text style={styles.selectButtonText}>Select Member to Alert</Text>
                <Ionicons name="chevron-down" size={16} color="#3D3D3D" />
              </TouchableOpacity>
            </View>

            {/* Attach Live Capture */}
            <View style={styles.section}>
              <View style={styles.labelContainer}>
                <Text style={styles.label}>Attach Live Capture</Text>
              </View>
              <TouchableOpacity style={styles.attachButton}>
                <Ionicons name="videocam-outline" size={24} color="#BAC84C" />
              </TouchableOpacity>
            </View>

            {/* Upload Images */}
            <View style={styles.uploadSection}>
              <View style={styles.uploadIconContainer}>
                <Ionicons name="images-outline" size={16} color="#3D3D3D" />
              </View>
              <Text style={styles.uploadText}>Start uploading images</Text>
            </View>

            {/* Send Alert Button */}
            <TouchableOpacity style={styles.sendButton}>
              <Text style={styles.sendButtonText}>Send Alert</Text>
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheetModal>

      {/* Bottom Sheets */}
      <RiskSelectionSheet ref={riskSelectionRef} onSelectRisk={handleRiskSelect} />
    </>
  );
});

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: '#0E0E10',
  },
  container: {
    flex: 1,
    paddingHorizontal: 31,
  },
  title: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 24,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: 16,
    color: '#A8A8A8',
  },
  subLabel: {
    fontSize: 14,
    color: '#9D9D9D',
  },
  selectButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#3D3D3D',
    borderRadius: 12,
  },
  selectedButton: {
    borderColor: '#BAC84C',
  },
  selectButtonText: {
    fontSize: 16,
    color: '#8A8A8A',
  },
  selectedButtonText: {
    color: '#BAC84C',
  },
  attachButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  uploadIconContainer: {
    width: 16,
    height: 16,
    marginRight: 8,
  },
  uploadText: {
    fontSize: 14,
    color: '#4A4A4A',
  },
  sendButton: {
    height: 56,
    backgroundColor: '#BAC84C',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 24,
  },
  sendButtonText: {
    fontSize: 16,
    color: '#0E0F10',
    fontWeight: '500',
  },
});
