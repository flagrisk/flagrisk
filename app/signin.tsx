import { useForm, FormProvider } from 'react-hook-form';

import { SignInScreen } from '~/view/SignIn/SignInScreen';
import { SignUpFormData } from '~/view/SignUp/types';

export default function SignIn() {
  const methods = useForm<SignUpFormData>();
  return (
    <FormProvider {...methods}>
      <SignInScreen />
    </FormProvider>
  );
}
