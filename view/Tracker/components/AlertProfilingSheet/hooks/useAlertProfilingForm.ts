import { useState } from 'react';

import { RiskType, SeverityType } from '../constants';
import { RecipientOption } from '../types';

type AlertProfilingForm = {
  risk?: RiskType;
  severity?: SeverityType;
  recipient?: RecipientOption;
  images: string[];
  videoUri?: string;
};

export const useAlertProfilingForm = () => {
  const [form, setForm] = useState<AlertProfilingForm>({
    risk: undefined,
    severity: undefined,
    recipient: undefined,
    images: [],
    videoUri: undefined,
  });

  const handleFormChange = (field: keyof AlertProfilingForm, value: any) => {
    setForm({ ...form, [field]: value });
  };

  const onSubmit = () => {
    console.log({ form });
  };

  return { form, handleFormChange, onSubmit };
};
