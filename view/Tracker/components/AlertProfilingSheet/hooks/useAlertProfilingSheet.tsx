import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import React, { useCallback, useMemo, useImperativeHandle, useRef, useState } from 'react';
import { Alert } from 'react-native';

import { RiskSelectionSheetRef } from '../../../../AlertProfiling/components/RiskSelectionSheet';
import { AlertProfilingSheetRef } from '../AlertProfilingSheet';
import { RecipientOption, RiskOption, SeverityOption } from '../types';

export const useAlertProfilingSheet = ({
  ref,
}: {
  ref: React.ForwardedRef<AlertProfilingSheetRef>;
}) => {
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

  return {
    bottomSheetRef,
    riskSelectionRef,
    selectedRisk,
    selectedSeverity,
    selectedRecipient,
    images,
    videoUri,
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
