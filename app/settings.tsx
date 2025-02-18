import { useRouter } from 'expo-router';
import { Instagram, Facebook, Twitter, Linkedin, Edit } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Image } from 'react-native';

import { Avatar } from '~/components/ui/avatar';
import { Card } from '~/components/ui/card';
import { NAV_THEME } from '~/lib/constants';
import { useAuth } from '~/lib/hooks/useAuth';
import { useUser } from '~/lib/hooks/useUser';

export default function SettingsScreen() {
  const { user } = useUser();
  const { signOut } = useAuth();

  const router = useRouter();
  const { phone, country, fullName } = user?.user_metadata || {};
  const { linkedin, twitter, facebook, instagram } = user?.user_metadata || {};
  if (!user) return null;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <Avatar
            size={100}
            source={{ uri: user.avatar_url }}
            fallback={user.email?.[0] || user.phone?.[0] || '?'}
          />
          <Pressable style={styles.editPictureButton}>
            <Edit size={16} color="#0E0E10" />
          </Pressable>
        </View>
        <Text style={styles.profileName}>{fullName || user.email || user.phone}</Text>
        <Pressable style={styles.editProfileButton} onPress={() => router.push('/edit-profile')}>
          <Text style={styles.editProfileButtonText}>Edit Profile</Text>
        </Pressable>
      </View>

      <Card style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Country</Text>
          <Text style={styles.value}>{country || '-'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email || '-'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{phone || '-'}</Text>
        </View>
      </Card>

      <Card style={styles.socialsCard}>
        <View style={styles.socialsRow}>
          <Text style={styles.label}>Socials</Text>
          <View style={styles.socialIcons}>
            {linkedin && (
              <Pressable style={styles.socialIcon}>
                <Linkedin size={20} color="#EB8052" />
              </Pressable>
            )}
            {twitter && (
              <Pressable style={styles.socialIcon}>
                <Twitter size={20} color="#38A195" />
              </Pressable>
            )}
            {facebook && (
              <Pressable style={styles.socialIcon}>
                <Facebook size={20} color="#BCDFDB" />
              </Pressable>
            )}
            {instagram && (
              <Pressable style={styles.socialIcon}>
                <Instagram size={20} color="#95ABFE" />
              </Pressable>
            )}
          </View>
        </View>
      </Card>

      <Card style={styles.signOutCard}>
        <Pressable onPress={() => void signOut()}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    color: '#fff',
    fontSize: 24,
    marginRight: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  profileSection: {
    alignItems: 'center',
    marginVertical: 30,
  },
  avatarContainer: {
    position: 'relative',
  },
  editPictureButton: {
    position: 'absolute',
    right: -8,
    bottom: 0,
    backgroundColor: '#BAC848',
    padding: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  profileName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 16,
  },
  editProfileButton: {
    backgroundColor: '#BAC848',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
  },
  editProfileButtonText: {
    color: '#0E0E10',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    flexShrink: 0,
    flexWrap: 'nowrap',
  },
  infoCard: {
    backgroundColor: '#101115',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 8,
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(150, 150, 150, 0.2)',
  },
  socialsCard: {
    backgroundColor: '#101115',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 8,
    padding: 16,
  },
  socialsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    color: '#6B7280',
  },
  value: {
    fontSize: 16,
    color: '#fff',
  },
  socialIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  socialIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#171A1F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutCard: {
    backgroundColor: '#101115',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 8,
    padding: 16,
  },
  signOutText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
