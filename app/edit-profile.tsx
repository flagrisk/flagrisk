import * as SelectPrimitive from '@rn-primitives/select';
import { useRouter } from 'expo-router';
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Pencil,
  ChevronDown,
  Check,
} from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { Avatar } from '~/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { NAV_THEME } from '~/lib/constants';
import { useUser } from '~/lib/hooks/useUser';
import { showMessage } from '~/lib/utils/showMessage';
import { supabaseClient } from '~/lib/utils/supabaseClient';

interface Option {
  label: string;
  value: string;
}

const COUNTRIES: Option[] = [
  { label: 'Nigeria', value: 'NG' },
  { label: 'United States', value: 'US' },
  { label: 'United Kingdom', value: 'UK' },
  // Add more countries as needed
];

const CURRENCIES: Option[] = [
  { label: 'Nigerian Naira (NGN)', value: 'NGN' },
  { label: 'US Dollar (USD)', value: 'USD' },
  { label: 'British Pound (GBP)', value: 'GBP' },
  // Add more currencies as needed
];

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
  const [country, setCountry] = useState<Option | undefined>(existingCountry);
  const [linkedin, setLinkedin] = useState('');
  const [twitter, setTwitter] = useState('');
  const [facebook, setFacebook] = useState('');
  const [instagram, setInstagram] = useState('');

  const [currency, setCurrency] = useState<Option | undefined>(existingCurrency);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log('existingFullName', existingFullName);
    setFullName(existingFullName || '');
    setPhone(existingPhone || '');
    setCountry(existingCountry ? { label: existingCountry, value: existingCountry } : undefined);
    setCurrency(
      existingCurrency ? { label: existingCurrency, value: existingCurrency } : undefined
    );
  }, [existingFullName, existingPhone, existingCountry]);

  if (!user) return null;
  const handleSave = async () => {
    try {
      setLoading(true);
      console.log('country', country);
      console.log('currency', currency);
      const { error } = await supabaseClient.auth.updateUser({
        data: {
          fullName,
          phone,
          linkedin,
          twitter,
          facebook,
          instagram,
          currency: currency?.value,
          country: country?.value,
        },
      });

      if (error) throw error;

      showMessage({
        message: 'Profile updated successfully',
        type: 'success',
      });
      await refreshUser();
      router.back();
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
    <View style={{ flex: 1, backgroundColor: '#0E0E10' }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarWrapper}>
              <Avatar
                size={120}
                source={{ uri: user.user_metadata.avatar_url }}
                fallback={user.email?.[0] || user.phone?.[0] || '?'}
              />
              <View style={styles.editIconWrapper}>
                <View style={styles.editIcon}>
                  <Pencil size={12} color="#0E0E10" />
                </View>
              </View>
            </View>
          </View>

          <View style={styles.form}>
            <View style={styles.inputWrapper}>
              <View style={styles.inputContent}>
                <Text style={styles.label} numberOfLines={1}>
                  FULL NAME
                </Text>
                <TextInput
                  style={styles.input}
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Enter your full name"
                  placeholderTextColor="#ffffff77"
                />
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <View style={styles.inputContent}>
                <Text style={styles.label} numberOfLines={1}>
                  PHONE
                </Text>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Enter your phone number"
                  placeholderTextColor="#ffffff77"
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <View style={styles.inputContent}>
                <Text style={styles.label} numberOfLines={1}>
                  EMAIL
                </Text>
                <TextInput
                  style={styles.input}
                  value={user?.email || ''}
                  editable={false}
                  placeholder="Enter your email"
                  placeholderTextColor="#ffffff77"
                />
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <View style={styles.inputContent}>
                <Text style={styles.label} numberOfLines={1}>
                  COUNTRY
                </Text>
                <Select value={country}>
                  <SelectTrigger className="h-full flex-1 border-0 bg-transparent">
                    <SelectValue placeholder="Select country" className="text-white" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {COUNTRIES.map((item) => (
                      <SelectItem
                        onPress={() => setCountry(item)}
                        key={item.value}
                        value={item.value}
                        label={item.label}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <View style={styles.inputContent}>
                <Text style={styles.label} numberOfLines={1}>
                  CURRENCY
                </Text>
                <Select value={currency}>
                  <SelectTrigger className="h-full flex-1 border-0 bg-transparent">
                    <SelectValue placeholder="Select currency" className="text-white" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {CURRENCIES.map((item) => (
                      <SelectItem
                        onPress={() => setCurrency(item)}
                        key={item.value}
                        value={item.value}
                        label={item.label}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.socialsLabel}>Social Networks</Text>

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
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 100,
  },
  avatarContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  avatarWrapper: {
    position: 'relative',
  },
  editIconWrapper: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  editIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#BAE8E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
    gap: 16,
  },
  inputWrapper: {
    backgroundColor: '#171A1F',
    borderRadius: 12,
    height: 48,
  },
  inputContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: '100%',
    gap: 12,
  },
  label: {
    fontSize: 14,
    color: '#ffffff77',
    width: 90,
    textTransform: 'uppercase',
  },
  socialsLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    height: '100%',
    minWidth: 100,
  },
  inputWithIcon: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  saveButton: {
    backgroundColor: '#BAC848',
    height: 56,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 32,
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
    backgroundColor: '#171A1F',
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 16,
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
    height: '100%',
    color: '#fff',
  },
  inputGroup: {
    gap: 16,
    paddingVertical: 16,
  },
});
