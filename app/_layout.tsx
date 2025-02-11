import { WelcomeSlides } from '~/components/WelcomeSlides/WelcomeSlides';
import '../global.css';

import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <>
      <Stack>
        <Stack.Screen
          name="signup"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="signin"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      <WelcomeSlides />
    </>
  );
}
