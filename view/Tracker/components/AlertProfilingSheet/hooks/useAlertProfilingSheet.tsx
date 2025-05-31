import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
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
    snapPoints,
    renderBackdrop,
    handleRiskSelect,
    handleSeveritySelect,
    handleCameraCapture,
    handleCameraClose,
    handleMediaCapture,
    handleSendAlert,
    setShowRiskModal,
  };
};
