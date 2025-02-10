import { useState } from 'react';
import { View } from 'react-native';

import { Container } from '~/components/Container';
import { Button } from '~/components/ui/button';
import { Checkbox } from '~/components/ui/checkbox';
import { Text } from '~/components/ui/text';
import { SignupMethodsTab } from '~/view/SignUp/SignupMethodsTab';

export default function CreateAccount() {
  const [agreedUserTerms, setAgreedUserTerms] = useState(false);
  return (
    <Container className="flex min-h-screen flex-1 flex-col py-20 text-white">
      <View className="flex flex-1 flex-col gap-4">
        <View className="flex flex-col gap-2">
          <Text className="text-2xl font-bold text-white">Create Account</Text>
          <Text className="text-grey">Sign in to access your account</Text>
        </View>
        <View className="flex w-full items-center gap-5">
          <SignupMethodsTab />
          <View className="flex flex-row items-center gap-2">
            <Checkbox checked={agreedUserTerms} onCheckedChange={setAgreedUserTerms} />
            <Text className="text-sm text-gray-400">
              By Continuing, you agree to the{' '}
              <Text className="font-bold">Terms and Conditions</Text>
            </Text>
          </View>
        </View>
      </View>
      <View>
        <Button className="mt-4">
          <Text>Create Account</Text>
        </Button>
      </View>
    </Container>
  );
}
