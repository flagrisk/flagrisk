import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { forwardRef, useRef } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { LatLng } from 'react-native-maps';

import { RiskSelectionSheet } from './RiskSelectionSheet';
import { CameraView } from '../CameraView';
import {
  RecipientSelectionModal,
  RecipientSelectionSheetRef,
} from './RecipientSelectionModal/RecipientSelectionModal';
import { UploadedMedia } from './UploadedMedia';
import {
  RiskTypeDescriptions,
  RiskTypeLabels,
  riskTypes,
  SeverityTypeColors,
  SeverityTypeLabels,
  severityTypes,
} from './constants';
import { useAlertProfilingSheet } from './hooks/useAlertProfilingSheet';
import { styles } from './styles';

export type AlertProfilingSheetRef = {
  expand: () => void;
  collapse: () => void;
};

type AlertProfilingSheetProps = {
  coordinates?: LatLng;
};

export const AlertProfilingSheet = forwardRef<AlertProfilingSheetRef, AlertProfilingSheetProps>(
  ({ coordinates }, ref) => {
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
      handleUploadImages,
      handleRemoveMedia,
      isAlertCreationPending,
      handleFormChange,
    } = useAlertProfilingSheet({
      ref,
      coordinates,
    });

    const recipientSelectionRef = useRef<RecipientSelectionSheetRef>(null);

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
                  <Ionicons
                    name="chevron-down"
                    size={16}
                    color={form.risk ? '#BAC84C' : '#3D3D3D'}
                  />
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
                  onPress={() => recipientSelectionRef.current?.expand()}>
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
              <TouchableOpacity
                onPress={handleCameraCapture}
                style={{
                  ...styles.section,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <View style={styles.labelContainer}>
                  <Text style={styles.label}>Attach Live Capture</Text>
                </View>
                <View style={styles.attachButton}>
                  <Ionicons
                    name="videocam-outline"
                    size={24}
                    color={form.medias.length > 0 ? '#BAC84C' : '#3D3D3D'}
                  />
                </View>
              </TouchableOpacity>

              {/* Upload Images */}
              <TouchableOpacity style={styles.uploadSection} onPress={handleUploadImages}>
                <View style={styles.uploadIconContainer}>
                  <Ionicons
                    name="images-outline"
                    size={16}
                    color={form.medias.length > 0 ? '#BAC84C' : '#3D3D3D'}
                  />
                </View>
                <Text
                  style={[styles.uploadText, form.medias.length > 0 && styles.activeUploadText]}>
                  Upload images or videos
                </Text>
              </TouchableOpacity>

              {form.medias?.map((media) => (
                <UploadedMedia
                  key={media.uri}
                  media={media}
                  handleRemoveMedia={() => handleRemoveMedia(media)}
                />
              ))}

              {/* Send Alert Button */}
              <TouchableOpacity
                style={[styles.sendButton, isAlertCreationPending && styles.disabledButton]}
                onPress={handleSendAlert}
                disabled={isAlertCreationPending}>
                <Text style={styles.sendButtonText}>
                  {isAlertCreationPending ? 'Creating Alert...' : 'Send Alert'}
                </Text>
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
        <CameraView
          visible={showCamera}
          onClose={handleCameraClose}
          onCapture={handleMediaCapture}
        />

        {/* Recipient Selection Modal */}
        <RecipientSelectionModal
          ref={recipientSelectionRef}
          selectedRecipients={form.recipients}
          onSelectRecipients={(recipients) => {
            handleFormChange('recipients', recipients);
          }}
        />
      </>
    );
  }
);
