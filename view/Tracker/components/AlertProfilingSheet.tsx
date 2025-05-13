import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import React, {
  useCallback,
  useMemo,
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Modal, ScrollView } from 'react-native';

import { CameraView } from './CameraView';
import {
  RiskSelectionSheet,
  RiskSelectionSheetRef,
} from '../../AlertProfiling/components/RiskSelectionSheet';

interface RiskOption {
  id: string;
  label: string;
  description: string;
}

interface SeverityOption {
  id: string;
  label: string;
  color: string;
}

interface RecipientOption {
  id: string;
  name: string;
  phone: string;
}

export interface AlertProfilingSheetRef {
  expand: () => void;
  collapse: () => void;
}

const riskOptions: RiskOption[] = [
  { id: 'theft', label: 'Theft', description: 'Report theft or robbery incidents' },
  { id: 'assault', label: 'Assault', description: 'Report physical assault or violence' },
  { id: 'suspicious', label: 'Suspicious Activity', description: 'Report suspicious behavior' },
  { id: 'vandalism', label: 'Vandalism', description: 'Report property damage or vandalism' },
  {
    id: 'harassment',
    label: 'Harassment',
    description: 'Report harassment or threatening behavior',
  },
];

const severityOptions: SeverityOption[] = [
  { id: 'high', label: 'High', color: '#FF4A4A' },
  { id: 'medium', label: 'Medium', color: '#FFA64A' },
  { id: 'low', label: 'Low', color: '#4AFF4A' },
];

export const AlertProfilingSheet = forwardRef<AlertProfilingSheetRef>((_, ref) => {
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  const riskSelectionRef = useRef<RiskSelectionSheetRef>(null);
  const [selectedRisk, setSelectedRisk] = React.useState<RiskOption | null>(null);
  const [selectedSeverity, setSelectedSeverity] = useState<SeverityOption | null>(null);
  const [selectedRecipient, setSelectedRecipient] = useState<RecipientOption | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [showRiskModal, setShowRiskModal] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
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
    setShowRiskModal(false);
  };

  const handleSeveritySelect = (severity: SeverityOption) => {
    setSelectedSeverity(severity);
  };

  const handleCameraCapture = () => {
    setShowCamera(true);
  };

  const handleCameraClose = () => {
    setShowCamera(false);
  };

  const handleMediaCapture = (uri: string) => {
    // Assuming video files end with common video extensions
    const isVideo = /\.(mp4|mov|avi|wmv)$/i.test(uri);
    if (isVideo) {
      setVideoUri(uri);
    } else {
      setImages((prev) => [...prev, uri]);
    }
  };

  const handleSendAlert = () => {
    if (!selectedRisk) {
      Alert.alert('Error', 'Please select a risk situation');
      return;
    }

    if (!selectedSeverity) {
      Alert.alert('Error', 'Please select risk severity');
      return;
    }

    // TODO: Implement send alert functionality
    Alert.alert('Success', 'Alert sent successfully');
    bottomSheetRef.current?.dismiss();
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
                onPress={() => setShowRiskModal(true)}>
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
              <View style={styles.severityContainer}>
                {severityOptions.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    style={[
                      styles.severityOption,
                      selectedSeverity?.id === option.id && styles.selectedSeverityOption,
                    ]}
                    onPress={() => handleSeveritySelect(option)}>
                    <View style={[styles.severityDot, { backgroundColor: option.color }]} />
                    <Text
                      style={[
                        styles.severityText,
                        selectedSeverity?.id === option.id && styles.selectedSeverityText,
                      ]}>
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Select Recipient */}
            <View style={styles.section}>
              <View style={styles.labelContainer}>
                <Text style={styles.label}>Select Recipient</Text>
                <Text style={styles.subLabel}>Want to send to your network (Optional)?</Text>
              </View>
              <TouchableOpacity
                style={[styles.selectButton, selectedRecipient && styles.selectedButton]}
                onPress={() =>
                  Alert.alert('Select Recipient', 'This will open recipient selection')
                }>
                <Text
                  style={[styles.selectButtonText, selectedRecipient && styles.selectedButtonText]}>
                  {selectedRecipient ? selectedRecipient.name : 'Select Member to Alert'}
                </Text>
                <Ionicons
                  name="chevron-down"
                  size={16}
                  color={selectedRecipient ? '#BAC84C' : '#3D3D3D'}
                />
              </TouchableOpacity>
            </View>

            {/* Attach Live Capture */}
            <View
              style={{ ...styles.section, flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={styles.labelContainer}>
                <Text style={styles.label}>Attach Live Capture</Text>
              </View>
              <TouchableOpacity style={styles.attachButton} onPress={handleCameraCapture}>
                <Ionicons
                  name="videocam-outline"
                  size={24}
                  color={videoUri ? '#BAC84C' : '#3D3D3D'}
                />
              </TouchableOpacity>
            </View>

            {/* Upload Images */}
            <TouchableOpacity style={styles.uploadSection} onPress={handleCameraCapture}>
              <View style={styles.uploadIconContainer}>
                <Ionicons
                  name="images-outline"
                  size={16}
                  color={images.length > 0 ? '#BAC84C' : '#3D3D3D'}
                />
              </View>
              <Text style={[styles.uploadText, images.length > 0 && styles.activeUploadText]}>
                {images.length > 0 ? `${images.length} images selected` : 'Start uploading images'}
              </Text>
            </TouchableOpacity>

            {/* Send Alert Button */}
            <TouchableOpacity
              style={[
                styles.sendButton,
                (!selectedRisk || !selectedSeverity) && styles.disabledButton,
              ]}
              onPress={handleSendAlert}
              disabled={!selectedRisk || !selectedSeverity}>
              <Text style={styles.sendButtonText}>Send Alert</Text>
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheetModal>

      {/* Bottom Sheets */}
      <RiskSelectionSheet ref={riskSelectionRef} onSelectRisk={handleRiskSelect} />

      {/* Risk Selection Modal */}
      <Modal
        visible={showRiskModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowRiskModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Risk</Text>
              <TouchableOpacity onPress={() => setShowRiskModal(false)}>
                <Ionicons name="close" size={24} color="#A8A8A8" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalScrollView}>
              {riskOptions.map((risk) => (
                <TouchableOpacity
                  key={risk.id}
                  style={[
                    styles.riskOption,
                    selectedRisk?.id === risk.id && styles.selectedRiskOption,
                  ]}
                  onPress={() => handleRiskSelect(risk)}>
                  <Text
                    style={[
                      styles.riskOptionLabel,
                      selectedRisk?.id === risk.id && styles.selectedRiskOptionLabel,
                    ]}>
                    {risk.label}
                  </Text>
                  <Text style={styles.riskOptionDescription}>{risk.description}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Camera View */}
      <CameraView visible={showCamera} onClose={handleCameraClose} onCapture={handleMediaCapture} />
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
  severityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  severityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#3D3D3D',
  },
  selectedSeverityOption: {
    borderColor: '#BAC84C',
    backgroundColor: 'rgba(186, 200, 76, 0.1)',
  },
  severityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  severityText: {
    fontSize: 14,
    color: '#8A8A8A',
  },
  selectedSeverityText: {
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
  activeUploadText: {
    color: '#BAC84C',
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
  disabledButton: {
    backgroundColor: '#4A4A4A',
  },
  sendButtonText: {
    fontSize: 16,
    color: '#0E0F10',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#0E0E10',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '600',
  },
  modalScrollView: {
    paddingHorizontal: 20,
  },
  riskOption: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3D3D3D',
    marginBottom: 12,
  },
  selectedRiskOption: {
    borderColor: '#BAC84C',
    backgroundColor: 'rgba(186, 200, 76, 0.1)',
  },
  riskOptionLabel: {
    fontSize: 16,
    color: '#FFF',
    marginBottom: 4,
  },
  selectedRiskOptionLabel: {
    color: '#BAC84C',
  },
  riskOptionDescription: {
    fontSize: 14,
    color: '#8A8A8A',
  },
});
