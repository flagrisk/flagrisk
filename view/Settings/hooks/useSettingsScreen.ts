import { useRouter } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const useSettingsScreen = () => {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const [notificationsMuted, setNotificationsMuted] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(colorScheme === 'dark');
  const [isSupportExpanded, setIsSupportExpanded] = React.useState(false);
  const [isLanguageExpanded, setIsLanguageExpanded] = React.useState(false);
  const [selectedLanguage, setSelectedLanguage] = React.useState('EN');

  // Update darkMode when system theme changes
  React.useEffect(() => {
    setDarkMode(colorScheme === 'dark');
  }, [colorScheme]);

  const handleLogout = () => {
    supabaseClient.auth.signOut();
  };

  return {
    notificationsMuted,
    setNotificationsMuted,
    darkMode,
    setDarkMode,
    isSupportExpanded,
    setIsSupportExpanded,
    isLanguageExpanded,
    setIsLanguageExpanded,
    selectedLanguage,
    setSelectedLanguage,
    handleLogout,
    router,
  };
};
