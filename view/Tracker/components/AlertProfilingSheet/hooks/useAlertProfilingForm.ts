import { useState } from 'react';
import { Alert } from 'react-native';
import { LatLng } from 'react-native-maps';

import { RiskType, SeverityType } from '../constants';
import { RecipientOption } from '../types';

import {
  AlertProfilingMedia,
  useCreateAlert,
} from '~/services/database/alertRepository/useCreateAlert';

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
  const { createAlert, isAlertCreationPending } = useCreateAlert();

  const [form, setForm] = useState<AlertProfilingForm>({
    ...formInitialState,
  });

  const handleFormChange = (field: keyof AlertProfilingForm, value: unknown) => {
    setForm({ ...form, [field]: value });
  };

  const resetForm = () => {
    setForm(formInitialState);
  };

  const onSubmit = ({ onSuccess }: { onSuccess: () => void }) => {
    if (!form.risk || !form.severity || !form.coordinates) {
      const nonFilledFields = [];
      if (!form.risk) nonFilledFields.push('Risk');
      if (!form.severity) nonFilledFields.push('Severity');
      if (!form.coordinates) nonFilledFields.push('Coordinates');
      Alert.alert('Error', `Please fill in all fields: ${nonFilledFields.join(', ')}`);
      return;
    }

    createAlert({
      alert: {
        risk: form.risk,
        severity: form.severity,
        recipients: form.recipients.map((recipient) => recipient.id),
        medias: form.medias,
        coordinates: form.coordinates,
      },
      onSuccess: () => {
        resetForm();
        onSuccess();
      },
    });
  };

  return { form, handleFormChange, onSubmit, isAlertCreationPending };
};
