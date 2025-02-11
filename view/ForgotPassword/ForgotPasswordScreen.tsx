import { useRouter } from 'expo-router';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { View, StyleSheet, Pressable, Image, ActivityIndicator } from 'react-native';

import { ForgotPasswordFormData } from './types';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';
import { useAuth } from '~/lib/hooks/useAuth';
import { showMessage } from '~/lib/showMessage';
import { LoginMethod, LoginMethods } from '~/types/types';

interface ForgotPasswordScreenProps {
  style?: object;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ style }) => {
  const { watch, setValue, getValues } = useFormContext<ForgotPasswordFormData>();
  const router = useRouter();
  const { forgotPassword } = useAuth();
  const [loading, setLoading] = React.useState(false);

  const activeTab = watch('activeTab');
  const identifier = watch('identifier');
  const countryCode = watch('countryCode');

  React.useEffect(() => {
    setValue('activeTab', LoginMethods.email);
    setValue('countryCode', '62');
  }, [setValue]);

  const handleRecoverPassword = async () => {
    const { identifier, activeTab, countryCode } = getValues();

    if (!identifier) {
      showMessage({
        message: 'Error',
        description: `Please enter your ${activeTab === LoginMethods.email ? 'email' : 'phone number'}`,
        type: 'error',
      });
      return;
    }

    try {
      setLoading(true);
      const finalIdentifier =
        activeTab === LoginMethods.email ? identifier : `+${countryCode}${identifier}`;

      await forgotPassword(finalIdentifier, activeTab);
      showMessage({
        message: 'Success',
        description: `Recovery instructions have been sent to your ${
          activeTab === LoginMethods.email ? 'email' : 'phone number'
        }`,
        type: 'success',
      });
      router.push('/signin');
    } catch (error) {
      console.error('Password recovery failed:', error);
      showMessage({
        message: 'Error',
        description: 'Failed to process password recovery request. Please try again.',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Image
          source={{
            uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/iconly-l-4.png',
          }}
          style={styles.backIcon}
        />
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>Forgot Password?</Text>
        <Text style={styles.subtitle}>
          {activeTab === LoginMethods.email
            ? "Enter your email below, and we'll send you a code to reset it"
            : "Enter your phone number below, and we'll send you a code to reset it"}
        </Text>

        {/* Tabs */}
        <View style={styles.tabs}>
          <Pressable
            style={[styles.tab, activeTab === LoginMethods.email && styles.activeTab]}
            onPress={() => setValue('activeTab', LoginMethods.email)}>
            <Text
              style={[styles.tabText, activeTab === LoginMethods.email && styles.activeTabText]}>
              Email
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tab, activeTab === 'phone' && styles.activeTab]}
            onPress={() => setValue('activeTab', 'phone')}>
            <Text style={[styles.tabText, activeTab === 'phone' && styles.activeTabText]}>
              Phone
            </Text>
          </Pressable>
        </View>

        {/* Input Fields */}
        {activeTab === LoginMethods.email ? (
          <View style={styles.inputContainer}>
            <View style={styles.emailInput}>
              <Input
                placeholder="Email Address"
                style={styles.input}
                value={identifier}
                onChangeText={(value) => setValue('identifier', value)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/alternate-email.png',
                }}
                style={styles.icon}
              />
            </View>
          </View>
        ) : (
          <View style={styles.inputContainer}>
            <View style={styles.phoneInputContainer}>
              <View style={styles.countryCode}>
                <Text style={styles.countryCodePrefix}>+</Text>
                <Input
                  value={countryCode}
                  onChangeText={(value) => setValue('countryCode', value)}
                  style={styles.countryCodeInput}
                  keyboardType="numeric"
                  numberOfLines={1}
                />
                <Image
                  source={{
                    uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/subtract.png',
                  }}
                  style={styles.dropdown}
                />
              </View>
              <View style={styles.phoneInput}>
                <Input
                  placeholder="Phone number"
                  style={styles.input}
                  value={identifier}
                  onChangeText={(value) => setValue('identifier', value)}
                  keyboardType="numeric"
                />
                <Image
                  source={{
                    uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/si-phone-2.png',
                  }}
                  style={styles.icon}
                />
              </View>
            </View>
          </View>
        )}
      </View>

      <Button
        style={styles.sendButton}
        onPress={handleRecoverPassword}
        disabled={loading || !identifier}>
        {loading ? (
          <ActivityIndicator color="#0e0e10" />
        ) : (
          <Text style={styles.sendButtonText}>Recover Password</Text>
        )}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e10',
    padding: 24,
    paddingTop: 60,
  },
  backButton: {
    width: 24,
    height: 24,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  content: {
    marginTop: 32,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins',
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins',
    color: '#a6a6a6',
    marginBottom: 24,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  tab: {
    paddingHorizontal: 14,
    height: 33,
    justifyContent: 'center',
  },
  activeTab: {
    borderBottomWidth: 0.89,
    borderBottomColor: '#bac848',
  },
  tabText: {
    fontSize: 14,
    color: '#666c6c',
  },
  activeTabText: {
    color: '#a7a7a7',
  },
  inputContainer: {
    gap: 16,
  },
  emailInput: {
    backgroundColor: '#17191f',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 48,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#464646',
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 48,
    gap: 7,
  },
  countryCodePrefix: {
    color: '#464646',
    fontSize: 14,
  },
  countryCodeInput: {
    width: 30,
    color: '#464646',
    fontSize: 14,
    padding: 0,
    overflow: 'hidden',
  },
  dropdown: {
    width: 12,
    height: 6.86,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: '#17191f',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 48,
  },
  input: {
    flex: 1,
    color: '#757a86',
    fontSize: 12,
  },
  icon: {
    width: 20,
    height: 20,
  },
  sendButton: {
    backgroundColor: '#bac848',
    borderRadius: 8,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
  },
  sendButtonText: {
    color: '#0e0e10',
    fontSize: 16,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
});
