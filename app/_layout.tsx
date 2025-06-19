import '../global.css';

import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { NavigationContainer } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { router, Stack } from 'expo-router';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { configureReanimatedLogger, ReanimatedLogLevel } from 'react-native-reanimated';
import Toast from 'react-native-toast-message';

import { AuthProvider } from '~/lib/Context/Auth';
import { useHandleDeepLink } from '~/lib/hooks/useHandleDeepLink';

// Configure Reanimated logger
configureReanimatedLogger({
  level: ReanimatedLogLevel.warn,
  strict: true, // Reanimated runs in strict mode by default
});

export default function RootLayout() {
  useHandleDeepLink();

  const [queryClient] = React.useState(() => new QueryClient());

  return (
    <NavigationContainer>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <BottomSheetModalProvider>
              <Stack>
                <Stack.Screen
                  name="index"
                  options={{
                    headerShown: false,
                  }}
                />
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
                    headerShown: true,
                    headerLeft: () => (
                      <Ionicons
                        name="arrow-back"
                        size={24}
                        color="white"
                        onPress={() => router.back()}
                      />
                    ),
                    headerTitle: '',
                    headerStyle: {
                      backgroundColor: '#0E0D10',
                    },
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
                  name="terms-of-use"
                  options={{
                    headerShown: true,
                    headerTitle: 'Terms of Use',
                    headerLeft: () => (
                      <Ionicons
                        name="arrow-back"
                        size={24}
                        color="white"
                        onPress={() => router.back()}
                      />
                    ),
                    headerStyle: {
                      backgroundColor: '#0E0D10',
                    },
                    headerTitleStyle: {
                      color: 'white',
                    },
                  }}
                />
                <Stack.Screen
                  name="privacy-policy"
                  options={{
                    headerShown: true,
                    headerTitle: 'Privacy Policy',
                    headerLeft: () => (
                      <Ionicons
                        name="arrow-back"
                        size={24}
                        color="white"
                        onPress={() => router.back()}
                      />
                    ),
                    headerStyle: {
                      backgroundColor: '#0E0D10',
                    },
                    headerTitleStyle: {
                      color: 'white',
                    },
                  }}
                />
                <Stack.Screen
                  name="profile"
                  options={{
                    headerShown: true,
                    headerTitle: 'Profile',
                    headerLeft: () => (
                      <Ionicons
                        name="arrow-back"
                        size={24}
                        color="white"
                        onPress={() => router.back()}
                      />
                    ),
                    headerStyle: {
                      backgroundColor: '#0E0D10',
                    },
                    headerTitleStyle: {
                      color: 'white',
                    },
                  }}
                />
                <Stack.Screen
                  name="edit-profile"
                  options={{
                    headerShown: true,
                    headerTitle: 'Edit Profile',
                    headerLeft: () => (
                      <Ionicons
                        name="arrow-back"
                        size={24}
                        color="white"
                        onPress={() => router.back()}
                      />
                    ),
                    headerStyle: {
                      backgroundColor: '#0E0D10',
                    },
                    headerTitleStyle: {
                      color: 'white',
                    },
                  }}
                />
                <Stack.Screen
                  name="dashboard"
                  options={{
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="settings"
                  options={{
                    headerShown: true,
                    headerTitle: 'Settings',
                    headerLeft: () => (
                      <Ionicons
                        name="arrow-back"
                        size={24}
                        color="white"
                        onPress={() => router.back()}
                      />
                    ),
                    headerStyle: {
                      backgroundColor: '#0E0D10',
                    },
                    headerTitleStyle: {
                      color: 'white',
                    },
                  }}
                />
                <Stack.Screen
                  name="change-password"
                  options={{
                    headerShown: true,
                    headerTitle: 'Change Password',
                    headerLeft: () => (
                      <Ionicons
                        name="arrow-back"
                        size={24}
                        color="white"
                        onPress={() => router.back()}
                      />
                    ),
                    headerStyle: {
                      backgroundColor: '#0E0D10',
                    },
                    headerTitleStyle: {
                      color: 'white',
                    },
                  }}
                />
                <Stack.Screen
                  name="network"
                  options={{
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="network/success"
                  options={{
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="network/phonebook"
                  options={{
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="notifications"
                  options={{
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="reviews"
                  options={{
                    headerShown: false,
                  }}
                />
                <Stack.Screen
                  name="subscription"
                  options={{
                    headerShown: false,
                  }}
                />
              </Stack>

              <Toast />
              <PortalHost />
            </BottomSheetModalProvider>
          </GestureHandlerRootView>
        </AuthProvider>
      </QueryClientProvider>
    </NavigationContainer>
  );
}
