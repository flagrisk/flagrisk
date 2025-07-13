import { Route } from 'expo-router';

export const Routes = {
  SIGN_IN: '/signin',
  SIGN_UP: '/signup',
  SIGN_UP_SUCCESS: '/signup-success',
  WELCOME: '/welcome',
  TRACKER: '/',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  NOTIFICATIONS: '/notifications',
  TERMS_OF_USE: '/terms-of-use',
  PRIVACY_POLICY: '/privacy-policy',
  NETWORK: '/network',
  FORGOT_PASSWORD: '/forgot-password',
  ALARM: '/alarm',
} as const satisfies Record<string, Route>;
