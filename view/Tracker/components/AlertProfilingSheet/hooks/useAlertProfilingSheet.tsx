import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import * as ImagePicker from 'expo-image-picker';
import React, { useCallback, useMemo, useImperativeHandle, useRef, useState } from 'react';
import { Alert } from 'react-native';

import { AlertProfilingSheetRef } from '../AlertProfilingSheet';
import { RiskSelectionSheetRef } from '../RiskSelectionSheet';
import { RiskType, SeverityType } from '../constants';
import { useAlertProfilingForm } from './useAlertProfilingForm';

export const useAlertProfilingSheet = ({
  ref,
}: {
  ref: React.ForwardedRef<AlertProfilingSheetRef>;
}) => {
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  const riskSelectionRef = useRef<RiskSelectionSheetRef>(null);
  const { form, handleFormChange, onSubmit } = useAlertProfilingForm();
  const [showRiskModal, setShowRiskModal] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showUploadImages, setShowUploadImages] = useState(false);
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

  const handleRiskSelect = (risk: RiskType) => {
    handleFormChange('risk', risk);
    setShowRiskModal(false);
  };

  const handleSeveritySelect = (severity: SeverityType) => {
    handleFormChange('severity', severity);
  };

  const handleCameraCapture = () => {
    setShowCamera(true);
  };

  const handleUploadImages = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        quality: 1,
        allowsMultipleSelection: true,
      });

      if (!result.canceled) {
        const newMedia = result.assets.map((asset) => asset.uri);
        const videos = newMedia.filter((uri) => /\.(mp4|mov|avi|wmv)$/i.test(uri));
        const images = newMedia.filter((uri) => !/\.(mp4|mov|avi|wmv)$/i.test(uri));

        if (videos.length > 0) {
          handleFormChange('videoUri', videos[0]); // Only take the first video
        }
        if (images.length > 0) {
          handleFormChange('images', [...(form.images || []), ...images]);
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload media');
    }
  };

  const handleCameraClose = () => {
    setShowCamera(false);
  };

  const handleMediaCapture = (uri: string) => {
    // Assuming video files end with common video extensions
    const isVideo = /\.(mp4|mov|avi|wmv)$/i.test(uri);
    if (isVideo) {
      handleFormChange('videoUri', uri);
    } else {
      handleFormChange('images', [...(form.images || []), uri]);
    }
  };

  const handleSendAlert = () => {
    if (!form.risk) {
      Alert.alert('Error', 'Please select a risk situation');
      return;
    }

    if (!form.severity) {
      Alert.alert('Error', 'Please select risk severity');
      return;
    }

    // TODO: Implement send alert functionality
    onSubmit();

    bottomSheetRef.current?.dismiss();
  };

  return {
    bottomSheetRef,
    riskSelectionRef,
    form,
    showRiskModal,
    showCamera,
    showUploadImages,
    snapPoints,
    renderBackdrop,
    handleRiskSelect,
    handleSeveritySelect,
    handleCameraCapture,
    handleCameraClose,
    handleMediaCapture,
    handleSendAlert,
    setShowRiskModal,
    handleUploadImages,
  };
};
