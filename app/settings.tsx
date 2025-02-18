import { Ionicons } from '@expo/vector-icons';
import { Switch } from 'components/ui/switch';
import { useRouter } from 'expo-router';
import { ExternalLink, Moon, Sun } from 'lucide-react-native';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export default function SettingsScreen() {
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

  return (
    <View style={styles.container}>
      {/* Header */}

      {/* Settings List */}
      <View style={styles.settingsList}>
        {/* Change Password */}
        <TouchableOpacity
          style={styles.settingItem}
          onPress={() => router.push('/change-password')}>
          <Text style={styles.settingText}>Change password</Text>
          <Ionicons name="chevron-forward" size={20} color="#CDD84F" />
        </TouchableOpacity>

        {/* Mute Notifications */}
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Mute Notifications</Text>
          <Switch value={notificationsMuted} onValueChange={setNotificationsMuted} showLabels />
        </View>

        {/* Switch Mode */}
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Switch Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            leftIcon={<Sun size={14} color="white" />}
            rightIcon={<Moon size={14} color="#F2C40C" />}
          />
        </View>

        {/* Language */}
        <View>
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setIsLanguageExpanded(!isLanguageExpanded)}>
            <Text style={styles.settingText}>Language</Text>
            <View style={styles.settingValue}>
              <Text style={styles.valueText}>{selectedLanguage}</Text>
              <Ionicons
                name={isLanguageExpanded ? 'chevron-down' : 'chevron-forward'}
                size={20}
                color="#CDD84F"
              />
            </View>
          </TouchableOpacity>

          {isLanguageExpanded && (
            <View style={styles.languageSubItems}>
              <TouchableOpacity
                style={[styles.subItem, selectedLanguage === 'EN' && styles.selectedLanguage]}
                onPress={() => {
                  setSelectedLanguage('EN');
                  setIsLanguageExpanded(false);
                }}>
                <Text
                  style={[
                    styles.subItemText,
                    selectedLanguage === 'EN' && styles.selectedLanguageText,
                  ]}>
                  English
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.subItem, selectedLanguage === 'FR' && styles.selectedLanguage]}
                onPress={() => {
                  setSelectedLanguage('FR');
                  setIsLanguageExpanded(false);
                }}>
                <Text
                  style={[
                    styles.subItemText,
                    selectedLanguage === 'FR' && styles.selectedLanguageText,
                  ]}>
                  French
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Support */}
        <View>
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setIsSupportExpanded(!isSupportExpanded)}>
            <Text style={styles.settingText}>Support</Text>
            <Ionicons
              name={isSupportExpanded ? 'chevron-down' : 'chevron-forward'}
              size={20}
              color="#CDD84F"
            />
          </TouchableOpacity>

          {isSupportExpanded && (
            <View style={styles.supportSubItems}>
              <TouchableOpacity style={styles.subItem}>
                <Text style={styles.subItemText}>Email</Text>
                <ExternalLink size={16} color="white" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.subItem}>
                <Text style={styles.subItemText}>FAQs</Text>
                <ExternalLink size={16} color="white" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Terms of Use */}
        <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/terms-of-use')}>
          <Text style={styles.settingText}>Terms of Use</Text>
          <Ionicons name="chevron-forward" size={20} color="#CDD84F" />
        </TouchableOpacity>

        {/* Privacy Policy */}
        <TouchableOpacity style={styles.settingItem} onPress={() => router.push('/privacy-policy')}>
          <Text style={styles.settingText}>Privacy Policy</Text>
          <Ionicons name="chevron-forward" size={20} color="#CDD84F" />
        </TouchableOpacity>

        {/* Log out */}
        <TouchableOpacity style={styles.settingItem} onPress={handleLogout}>
          <Text style={styles.settingText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0D10',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  backButton: {
    marginRight: 20,
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
  },
  settingsList: {
    padding: 20,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  settingText: {
    color: 'white',
    fontSize: 16,
  },
  settingValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  valueText: {
    color: '#E0DFDf',
    fontSize: 14,
  },
  supportSubItems: {
    paddingLeft: 16,
    gap: 20,
    marginTop: 20,
  },
  subItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subItemText: {
    color: 'white',
    fontSize: 16,
  },
  languageSubItems: {
    paddingLeft: 16,
    gap: 20,
    marginTop: 20,
  },
  selectedLanguage: {
    backgroundColor: 'rgba(205, 216, 79, 0.2)',
    borderRadius: 8,
    padding: 8,
  },
  selectedLanguageText: {
    color: '#CDD84F',
  },
});
