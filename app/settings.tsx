import { useColorScheme } from 'nativewind';
import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';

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

  if (!user) return null;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Avatar
          size={120}
          source={{ uri: user.avatar_url }}
          fallback={user.email?.[0] || user.phone?.[0] || '?'}
        />
        <Text style={[styles.name, { color: theme.text }]}>
          {user.full_name || user.email || user.phone}
        </Text>
      </View>

      <Card style={styles.card}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Email</Text>
          <Text style={[styles.value, { color: theme.text }]}>{user.email || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Phone</Text>
          <Text style={[styles.value, { color: theme.text }]}>{user.phone || '-'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Country</Text>
          <Text style={[styles.value, { color: theme.text }]}>{user.country || '-'}</Text>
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
});
