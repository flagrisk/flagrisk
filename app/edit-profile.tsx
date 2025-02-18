import { useRouter } from 'expo-router';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, ScrollView } from 'react-native';

import { Avatar } from '~/components/ui/avatar';
import { NAV_THEME } from '~/lib/constants';
import { useUser } from '~/lib/hooks/useUser';
import { showMessage } from '~/lib/utils/showMessage';
import { supabaseClient } from '~/lib/utils/supabaseClient';

export default function EditProfileScreen() {
  const { user, refreshUser } = useUser();

  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const theme = NAV_THEME[colorScheme || 'light'];
  const {
    phone: existingPhone,
    country: existingCountry,
    fullName: existingFullName,
    currency: existingCurrency,
  } = user?.user_metadata || {};

  const [fullName, setFullName] = useState(existingFullName || '');
  const [phone, setPhone] = useState(existingPhone || '');
  const [country, setCountry] = useState(existingCountry || '');
  const [linkedin, setLinkedin] = useState('');
  const [twitter, setTwitter] = useState('');
  const [facebook, setFacebook] = useState('');
  const [instagram, setInstagram] = useState('');

  const [currency, setCurrency] = useState(existingCurrency || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFullName(existingFullName || '');
    setPhone(existingPhone || '');
    setCountry(existingCountry || '');
  }, [existingFullName, existingPhone, existingCountry]);

  if (!user) return null;

  const handleSave = async () => {
    try {
      setLoading(true);

      const { error } = await supabaseClient.auth.updateUser({
        data: {
          fullName,
          phone,
          country,
          linkedin,
          twitter,
          facebook,
          instagram,
        },
      });

      if (error) throw error;

      showMessage({
        message: 'Profile updated successfully',
        type: 'success',
      });
      router.back();
      await refreshUser();
    } catch (error) {
      console.error('Error updating profile:', error);
      showMessage({
        message: 'Error updating profile',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}>
      <View style={styles.avatarContainer}>
        <Avatar
          size={120}
          source={{ uri: user.avatar_url }}
          fallback={user.email?.[0] || user.phone?.[0] || '?'}
        />
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.text }]}>Full Name</Text>
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your full name"
            placeholderTextColor={theme.text}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.text }]}>Phone</Text>
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
            placeholderTextColor={theme.text}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.text }]}>Country</Text>
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            value={country}
            onChangeText={setCountry}
            placeholder="Enter your country"
            placeholderTextColor={theme.text}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.text }]}>Currency</Text>
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            value={currency}
            onChangeText={setCurrency}
            placeholder="Enter your currency"
            placeholderTextColor={theme.text}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: theme.text }]}>Social Networks</Text>

          <View style={styles.socialInput}>
            <View style={styles.socialIcon}>
              <Linkedin size={20} color={theme.text} />
            </View>
            <TextInput
              style={[
                styles.input,
                styles.socialTextInput,
                { color: theme.text, borderColor: theme.border },
              ]}
              value={linkedin}
              onChangeText={setLinkedin}
              placeholder="LinkedIn profile URL"
              placeholderTextColor={theme.text}
            />
          </View>

          <View style={styles.socialInput}>
            <View style={styles.socialIcon}>
              <Twitter size={20} color={theme.text} />
            </View>
            <TextInput
              style={[
                styles.input,
                styles.socialTextInput,
                { color: theme.text, borderColor: theme.border },
              ]}
              value={twitter}
              onChangeText={setTwitter}
              placeholder="Twitter profile URL"
              placeholderTextColor={theme.text}
            />
          </View>

          <View style={styles.socialInput}>
            <View style={styles.socialIcon}>
              <Facebook size={20} color={theme.text} />
            </View>
            <TextInput
              style={[
                styles.input,
                styles.socialTextInput,
                { color: theme.text, borderColor: theme.border },
              ]}
              value={facebook}
              onChangeText={setFacebook}
              placeholder="Facebook profile URL"
              placeholderTextColor={theme.text}
            />
          </View>

          <View style={styles.socialInput}>
            <View style={styles.socialIcon}>
              <Instagram size={20} color={theme.text} />
            </View>
            <TextInput
              style={[
                styles.input,
                styles.socialTextInput,
                { color: theme.text, borderColor: theme.border },
              ]}
              value={instagram}
              onChangeText={setInstagram}
              placeholder="Instagram profile URL"
              placeholderTextColor={theme.text}
            />
          </View>
        </View>

        <Pressable
          style={[styles.saveButton, loading && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={loading}>
          <Text style={styles.saveButtonText}>{loading ? 'Saving...' : 'Save Profile'}</Text>
        </Pressable>
      </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  backButton: {
    padding: 8,
  },
  backText: {
    fontSize: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 16,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    opacity: 0.7,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#171A1F',
  },
  saveButton: {
    backgroundColor: '#BAC848',
    height: 56,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0E0E10',
  },
  socialInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  socialIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#171A1F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialTextInput: {
    flex: 1,
  },
});
