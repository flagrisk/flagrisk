import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useUser } from '~/lib/hooks/useUser';
import { DashboardOptions } from '~/view/Dashboard/DashboardOptions/DashboardOptions';

export default function DashboardScreen() {
  const router = useRouter();
  const { user } = useUser();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.profileSection}
          onPress={() => router.push('/profile')}>
          {/* Profile Image and Info */}
          <View style={styles.avatarContainer}>
            <Image
              source={require('../assets/images/profile-picture-placeholder.png')}
              style={styles.avatar}
              contentFit="cover"
            />
          </View>

          <View style={styles.userInfo}>
            <Text style={styles.welcomeText}>Welcome back!</Text>
            <Text style={styles.nameText}>{user?.user_metadata.fullName ?? ''}</Text>
            <View style={styles.planInfo}>
              <Text style={styles.planText}>Free Plan</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Action Icons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.iconButton}>
            <View style={styles.iconCircle}>
              <Ionicons name="videocam-outline" size={16} color="#BAC84C" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/settings')}>
            <View style={[styles.iconCircle, styles.settingsCircle]}>
              <Ionicons name="settings-outline" size={16} color="#0F1012" />
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <DashboardOptions />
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
    paddingTop: 60,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarContainer: {
    width: 44,
    height: 44,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 22,
  },
  userInfo: {
    gap: 0,
  },
  welcomeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  nameText: {
    color: '#ABABAB',
    fontSize: 14,
    marginTop: 4,
  },
  planInfo: {
    marginTop: 4,
  },
  planText: {
    color: '#E0DFDF',
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 13,
  },
  iconButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#BAC84C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsCircle: {
    backgroundColor: '#BAC84C',
    borderWidth: 0,
  },
});
