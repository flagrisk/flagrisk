import { FormProvider, useForm } from 'react-hook-form';

import { LoginMethods } from '~/types/types';
import { ForgotPasswordScreen } from '~/view/ForgotPassword/ForgotPasswordScreen';
import { ForgotPasswordFormData } from '~/view/ForgotPassword/types';

export default function ForgotPassword() {
  const methods = useForm<ForgotPasswordFormData>({
    defaultValues: {
      activeTab: LoginMethods.email,
      countryCode: '62',
      identifier: '',
    },
  });

  return (
    <FormProvider {...methods}>
      <ForgotPasswordScreen />
    </FormProvider>
  );
}
