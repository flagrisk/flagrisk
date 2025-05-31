import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Modal, ScrollView } from 'react-native';

import { RiskSelectionSheet } from './RiskSelectionSheet';
import { CameraView } from '../CameraView';
import {
  RiskTypeDescriptions,
  RiskTypeLabels,
  riskTypes,
  SeverityTypeColors,
  SeverityTypeLabels,
  severityTypes,
} from './constants';
import { useAlertProfilingSheet } from './hooks/useAlertProfilingSheet';

export type AlertProfilingSheetRef = {
  expand: () => void;
  collapse: () => void;
};

export const AlertProfilingSheet = forwardRef<AlertProfilingSheetRef>((_, ref) => {
  const {
    bottomSheetRef,
    riskSelectionRef,
    form,
    snapPoints,
    renderBackdrop,
    showRiskModal,
    showCamera,
    handleRiskSelect,
    handleSeveritySelect,
    handleCameraCapture,
    handleCameraClose,
    handleMediaCapture,
    handleSendAlert,
    setShowRiskModal,
  } = useAlertProfilingSheet({
    ref,
  });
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
                style={[styles.selectButton, form.risk && styles.selectedButton]}
                onPress={() => setShowRiskModal(true)}>
                <Text style={[styles.selectButtonText, form.risk && styles.selectedButtonText]}>
                  {form.risk ? RiskTypeLabels[form.risk] : 'Select risk'}
                </Text>
                <Ionicons name="chevron-down" size={16} color={form.risk ? '#BAC84C' : '#3D3D3D'} />
              </TouchableOpacity>
            </View>

            {/* Risk Severity */}
            <View style={styles.section}>
              <Text style={styles.label}>Risk Severity</Text>
              <View style={styles.severityContainer}>
                {severityTypes.map((severity) => (
                  <TouchableOpacity
                    key={severity}
                    style={[
                      styles.severityOption,
                      form.severity === severity && styles.selectedSeverityOption,
                    ]}
                    onPress={() => handleSeveritySelect(severity)}>
                    <View
                      style={[
                        styles.severityDot,
                        { backgroundColor: SeverityTypeColors[severity] },
                      ]}
                    />
                    <Text
                      style={[
                        styles.severityText,
                        form.severity === severity && styles.selectedSeverityText,
                      ]}>
                      {SeverityTypeLabels[severity]}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Select Recipient */}
            <View style={styles.section}>
              <View style={styles.labelContainer}>
                <Text style={styles.label}>Select Recipients</Text>
                <Text style={styles.subLabel}>Want to send to your network (Optional)?</Text>
              </View>
              <TouchableOpacity
                style={[styles.selectButton, form.recipients.length > 0 && styles.selectedButton]}
                onPress={() =>
                  Alert.alert('Select Recipient', 'This will open recipient selection')
                }>
                <Text
                  style={[
                    styles.selectButtonText,
                    form.recipients.length > 0 && styles.selectedButtonText,
                  ]}>
                  {form.recipients.length > 0
                    ? `${form.recipients.length} members selected`
                    : 'Select Members to Alert'}
                </Text>
                <Ionicons
                  name="chevron-down"
                  size={16}
                  color={form.recipients.length > 0 ? '#BAC84C' : '#3D3D3D'}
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
                  color={form.videoUri ? '#BAC84C' : '#3D3D3D'}
                />
              </TouchableOpacity>
            </View>

            {/* Upload Images */}
            <TouchableOpacity style={styles.uploadSection} onPress={handleCameraCapture}>
              <View style={styles.uploadIconContainer}>
                <Ionicons
                  name="images-outline"
                  size={16}
                  color={form.images?.length > 0 ? '#BAC84C' : '#3D3D3D'}
                />
              </View>
              <Text style={[styles.uploadText, form.images?.length > 0 && styles.activeUploadText]}>
                {form.images?.length > 0
                  ? `${form.images.length} images selected`
                  : 'Start uploading images'}
              </Text>
            </TouchableOpacity>

            {/* Send Alert Button */}
            <TouchableOpacity
              style={[styles.sendButton, (!form.risk || !form.severity) && styles.disabledButton]}
              onPress={handleSendAlert}
              disabled={!form.risk || !form.severity}>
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
              {riskTypes.map((risk) => (
                <TouchableOpacity
                  key={risk}
                  style={[styles.riskOption, form.risk === risk && styles.selectedRiskOption]}
                  onPress={() => handleRiskSelect(risk)}>
                  <Text
                    style={[
                      styles.riskOptionLabel,
                      form.risk === risk && styles.selectedRiskOptionLabel,
                    ]}>
                    {RiskTypeLabels[risk]}
                  </Text>
                  <Text style={styles.riskOptionDescription}>{RiskTypeDescriptions[risk]}</Text>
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
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 15,
    color: '#A8A8A8',
  },
  subLabel: {
    fontSize: 12,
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
