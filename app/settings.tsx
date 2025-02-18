import { Ionicons } from '@expo/vector-icons';
import { Switch } from 'components/ui/switch';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export default function SettingsScreen() {
  const router = useRouter();
  const [notificationsMuted, setNotificationsMuted] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(true);

  const handleLogout = () => {
    supabaseClient.auth.signOut();
  };

  return (
    <View style={styles.container}>
      {/* Header */}

      {/* Settings List */}
      <View style={styles.settingsList}>
        {/* Change Password */}
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Change password</Text>
          <Ionicons name="chevron-forward" size={20} color="#CDD84F" />
        </TouchableOpacity>

        {/* Currency */}
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Currency</Text>
          <View style={styles.settingValue}>
            <Text style={styles.valueText}>NGN</Text>
            <Ionicons name="chevron-forward" size={20} color="#CDD84F" />
          </View>
        </TouchableOpacity>

        {/* Mute Notifications */}
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Mute Notifications</Text>
          <Switch value={notificationsMuted} onValueChange={setNotificationsMuted} />
        </View>

        {/* Switch Mode */}
        <View style={styles.settingItem}>
          <Text style={styles.settingText}>Switch Mode</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>

        {/* Language */}
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Language</Text>
          <View style={styles.settingValue}>
            <Text style={styles.valueText}>EN</Text>
            <Ionicons name="chevron-forward" size={20} color="#CDD84F" />
          </View>
        </TouchableOpacity>

        {/* Support */}
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Support</Text>
          <Ionicons name="chevron-forward" size={20} color="#CDD84F" />
        </TouchableOpacity>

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
});
