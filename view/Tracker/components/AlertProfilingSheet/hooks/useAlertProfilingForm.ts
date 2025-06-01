import { CameraCapturedPicture } from 'expo-camera';
import { ImagePickerAsset } from 'expo-image-picker';
import { useState } from 'react';
import { Alert } from 'react-native';
import { LatLng } from 'react-native-maps';

import { RiskType, SeverityType } from '../constants';
import { RecipientOption } from '../types';

import { useCreateAlert } from '~/services/database/alertRepository/useCreateAlert';

export type AlertProfilingMedia = ImagePickerAsset | CameraCapturedPicture | { uri: string };

type AlertProfilingForm = {
  risk?: RiskType;
  severity?: SeverityType;
  recipients: RecipientOption[];
  medias: AlertProfilingMedia[];
  coordinates?: LatLng;
};

const formInitialState: AlertProfilingForm = {
  risk: undefined,
  severity: undefined,
  recipients: [],
  medias: [],
  coordinates: undefined,
};

export const useAlertProfilingForm = () => {
  const { createAlert } = useCreateAlert();
  const [form, setForm] = useState<AlertProfilingForm>({
    ...formInitialState,
  });

  const handleFormChange = (field: keyof AlertProfilingForm, value: unknown) => {
    setForm({ ...form, [field]: value });
  };

  const resetForm = () => {
    setForm(formInitialState);
  };

  const onSubmit = () => {
    if (!form.risk || !form.severity || !form.coordinates) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    createAlert({
      risk: form.risk,
      severity: form.severity,
      recipients: [],
      medias: [],
      coordinates: form.coordinates,
    });

    resetForm();
  };

  return { form, handleFormChange, onSubmit };
};
