import '../global.css';

import { Stack } from 'expo-router';
import React from 'react';
import Toast from 'react-native-toast-message';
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
        <Stack.Screen
          name="forgot-password"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="welcome"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="signup-success"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="logged"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      <Toast />
    </>
  );
}
