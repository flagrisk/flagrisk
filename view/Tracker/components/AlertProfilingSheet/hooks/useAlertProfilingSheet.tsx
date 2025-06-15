import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import * as ImagePicker from 'expo-image-picker';
import React, {
  useCallback,
  useMemo,
  useImperativeHandle,
  useRef,
  useState,
  useEffect,
} from 'react';
import { Alert } from 'react-native';
import { LatLng } from 'react-native-maps';

import { AlertProfilingSheetRef } from '../AlertProfilingSheet';
import { RiskSelectionSheetRef } from '../RiskSelectionSheet';
import { RiskType, SeverityType } from '../constants';
import { useAlertProfilingForm } from './useAlertProfilingForm';

import { AlertProfilingMedia } from '~/services/database/alertRepository/useCreateAlert';

export const useAlertProfilingSheet = ({
  ref,
  coordinates,
}: {
  ref: React.ForwardedRef<AlertProfilingSheetRef>;
  coordinates?: LatLng;
}) => {
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);
  const riskSelectionRef = useRef<RiskSelectionSheetRef>(null);
  const { form, handleFormChange, onSubmit, isAlertCreationPending } = useAlertProfilingForm();
  const [showRiskModal, setShowRiskModal] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const snapPoints = useMemo(() => ['90%'], []);

  useEffect(() => {
    if (coordinates) {
      handleFormChange('coordinates', coordinates);
    }
  }, [coordinates]);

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
        const newMedias = result.assets.map((asset) => asset);
        handleFormChange('medias', [...(form.medias || []), ...newMedias]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload media');
    }
  };

  const handleRemoveMedia = (media: AlertProfilingMedia) => {
    handleFormChange(
      'medias',
      form.medias?.filter((m) => m.uri !== media.uri)
    );
  };

  const handleCameraClose = () => {
    setShowCamera(false);
  };

  const handleMediaCapture = (media: AlertProfilingMedia) => {
    handleFormChange('medias', [...(form.medias || []), media]);
  };

  const handleSendAlert = () => {
    if (!form.coordinates) {
      Alert.alert(
        'Required fields',
        'Please close the sheet and select a location on the map then click on the pencil icon'
      );
      return;
    }

    if (!form.risk) {
      Alert.alert('Error', 'Please select a risk situation');
      return;
    }

    if (!form.severity) {
      Alert.alert('Error', 'Please select risk severity');
      return;
    }

    onSubmit({
      onSuccess: () => {
        bottomSheetRef.current?.dismiss();
        Alert.alert('Alert created successfully');
      },
    });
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
    handleUploadImages,
    handleRemoveMedia,
    isAlertCreationPending,
    handleFormChange,
  };
};
