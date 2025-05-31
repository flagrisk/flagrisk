import { CameraCapturedPicture } from 'expo-camera';
import { ImagePickerAsset } from 'expo-image-picker';
import { useState } from 'react';
import { LatLng } from 'react-native-maps';

import { RiskType, SeverityType } from '../constants';
import { RecipientOption } from '../types';

export type AlertProfilingMedia = ImagePickerAsset | CameraCapturedPicture | { uri: string };

type AlertProfilingForm = {
  risk?: RiskType;
  severity?: SeverityType;
  recipients: RecipientOption[];
  medias: AlertProfilingMedia[];
  coordinates?: LatLng;
};

export const useAlertProfilingForm = () => {
  const [form, setForm] = useState<AlertProfilingForm>({
    risk: undefined,
    severity: undefined,
    recipients: [],
    medias: [],
    coordinates: undefined,
  });

  const handleFormChange = (field: keyof AlertProfilingForm, value: unknown) => {
    setForm({ ...form, [field]: value });
  };

  const onSubmit = () => {
    console.log({ form });
  };

  return { form, handleFormChange, onSubmit };
};
