import { useRouter } from 'expo-router';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Linking } from 'react-native';

import { Avatar } from '~/components/ui/avatar';
import { Card } from '~/components/ui/card';
import { NAV_THEME } from '~/lib/constants';
import { useAuth } from '~/lib/hooks/useAuth';
import { useUser } from '~/lib/hooks/useUser';

export default function SettingsScreen() {
  const { user } = useUser();
  const { signOut } = useAuth();
  const { colorScheme } = useColorScheme();
  const theme = NAV_THEME[colorScheme || 'light'];
  const router = useRouter();
  const { phone, country, fullName } = user?.user_metadata || {};
  const { linkedin, twitter, facebook, instagram } = user?.user_metadata || {};
  if (!user) return null;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Avatar
            size={120}
            source={{ uri: user.avatar_url }}
            fallback={user.email?.[0] || user.phone?.[0] || '?'}
          />
          <Pressable style={styles.editButton} onPress={() => router.push('/edit-profile')}>
            <Text style={[styles.editButtonText, { color: theme.text }]}>Edit</Text>
          </Pressable>
        </View>
        <Text style={[styles.name, { color: theme.text }]}>
          {fullName || user.email || user.phone}
        </Text>
      </View>

      <Card style={styles.card}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Email</Text>
          <Text style={[styles.value, { color: theme.text }]}>{user.email || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Phone</Text>
          <Text style={[styles.value, { color: theme.text }]}>{phone || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Country</Text>
          <Text style={[styles.value, { color: theme.text }]}>{country || '-'}</Text>
        </View>
      </Card>

      <Card style={styles.card}>
        <View style={styles.socialRow}>
          <Text style={[styles.label, { color: theme.text, opacity: 0.7 }]}>Socials</Text>
          <View style={styles.socialIcons}>
            {linkedin && (
              <Pressable style={styles.socialIcon} onPress={() => Linking.openURL(linkedin)}>
                <Linkedin size={24} color="#EB8052" />
              </Pressable>
            )}
            {twitter && (
              <Pressable style={styles.socialIcon} onPress={() => Linking.openURL(twitter)}>
                <Twitter size={24} color="#38A195" />
              </Pressable>
            )}
            {facebook && (
              <Pressable style={styles.socialIcon} onPress={() => Linking.openURL(facebook)}>
                <Facebook size={24} color="#BCDFDB" />
              </Pressable>
            )}
            {instagram && (
              <Pressable style={styles.socialIcon} onPress={() => Linking.openURL(instagram)}>
                <Instagram size={24} color="#95ABFE" />
              </Pressable>
            )}
          </View>
        </View>
      </Card>

      <Card style={styles.card}>
        <Pressable onPress={() => void signOut()}>
          <Text style={[styles.signOut, { color: theme.notification }]}>Sign Out</Text>
        </Pressable>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e10',
    color: '#fff',
  },
  content: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginVertical: 32,
  },
  name: {
    fontSize: 24,
    fontWeight: '600',
    marginTop: 16,
  },
  card: {
    marginBottom: 16,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(150, 150, 150, 0.2)',
  },
  label: {
    fontSize: 16,
    opacity: 0.7,
  },
  value: {
    fontSize: 16,
  },
  signOut: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  avatarContainer: {
    position: 'relative',
  },
  editButton: {
    position: 'absolute',
    right: -20,
    bottom: 0,
    backgroundColor: '#BAC848',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  socialIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  socialIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#171A1F',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
