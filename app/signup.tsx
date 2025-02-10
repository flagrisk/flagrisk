import { View } from 'react-native';

import { Container } from '~/components/Container';
import { Button } from '~/components/ui/button';
import { SignupMethodsTab } from '~/view/SignUp/SignupMethodsTab';

export default function CreateAccount() {
  return (
    <Container className="flex min-h-screen flex-1 flex-col bg-black px-10 py-20 text-white">
      <View className="flex flex-1 flex-col gap-4">
        <View className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold">Create Account</h1>
          <p className="text-grey">Sign in to access your account</p>
        </View>
        <View className="flex items-center gap-5">
          <SignupMethodsTab />
          <div className="flex items-center gap-2">
            <input type="checkbox" id="terms" className="h-5 w-5" />
            <label htmlFor="terms" className="text-sm text-gray-400">
              By Continuing, you agree to the{' '}
              <span className="font-bold">Terms and Conditions</span>
            </label>
          </div>
        </View>
      </View>
      <View>
        <Button className="mt-4">Create Account</Button>
      </View>
    </Container>
  );
}
