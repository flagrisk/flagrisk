import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { View, StyleSheet, Pressable, Image } from 'react-native';

import { SignUpFormData } from '../SignUp/types';
import { EmailSignIn } from './components/EmailSignIn';
import { PhoneSignIn } from './components/PhoneSignIn';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';
import { HIDE_PHONE_RELATED_FEATURES } from '~/lib/constants';
import { useAuth } from '~/lib/hooks/useAuth';
import { LoginMethod, LoginMethods } from '~/types/types';

export const SignInScreen = () => {
  const [activeTab, setActiveTab] = useState<LoginMethod>(LoginMethods.email);
  const [showPassword, setShowPassword] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);
  const router = useRouter();
  const { signInWithEmail, signInWithPhone, loading } = useAuth();
  const { watch, setValue } = useFormContext<SignUpFormData>();
  const email = watch('email');
  const phone = watch('phone');
  const countryCode = watch('countryCode');
  const password = watch('password');

  const handleLogin = async () => {
    setSignInError(null);
    if (activeTab === LoginMethods.email) {
      if (!email || !password) {
        setSignInError('Please enter email and password');
        return;
      }

      await signInWithEmail(email, password);
    } else {
      if (!phone || !password) {
        setSignInError('Please enter phone and password');
        return;
      }
      await signInWithPhone({ phoneNumber: phone, countryCode });
    }
  };

  return (
    <View style={styles.container}>
      <View className="flex w-full flex-1">
        <View className="w-full pt-8">
          <View
            style={{
              gap: 8,
              marginTop: 16,
              alignItems: 'flex-start',
            }}>
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subtitle}>Sign in to access your account</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <Pressable
            style={[styles.tab, activeTab === LoginMethods.email && styles.activeTab]}
            onPress={() => setActiveTab(LoginMethods.email)}>
            <Text
              style={[styles.tabText, activeTab === LoginMethods.email && styles.activeTabText]}>
              Email
            </Text>
          </Pressable>
          {!HIDE_PHONE_RELATED_FEATURES && (
            <Pressable
              style={[styles.tab, activeTab === 'phone' && styles.activeTab]}
              onPress={() => setActiveTab('phone')}>
              <Text style={[styles.tabText, activeTab === 'phone' && styles.activeTabText]}>
                Phone
              </Text>
            </Pressable>
          )}
        </View>

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          {activeTab === LoginMethods.email ? <EmailSignIn /> : <PhoneSignIn />}

          <View style={styles.passwordContainer}>
            <Input
              placeholder="Password"
              secureTextEntry={!showPassword}
              style={styles.input}
              value={password}
              onChangeText={(text) => setValue('password', text)}
              autoCapitalize="none"
              textContentType="password"
            />
            <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/mdi-eye-2.png',
                }}
                style={styles.icon}
              />
            </Pressable>
          </View>
          <Text style={styles.forgotPassword} onPress={() => router.push('/forgot-password')}>
            Forgot Password?
          </Text>
          {signInError && <Text style={styles.error}>{signInError}</Text>}
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          style={[
            styles.loginButton,
            (loading || (!email && !phone) || !password) && styles.disabledButton,
          ]}
          onPress={handleLogin}
          disabled={loading || (!email && !phone) || !password}>
          <Text style={styles.loginButtonText}>{loading ? 'Loading...' : 'Log In'}</Text>
        </Button>

        <Text style={styles.createAccount}>
          Don't have an account?{' '}
          <Text onPress={() => router.push('/signup')} style={styles.createAccountLink}>
            Create Account
          </Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    height: '100%',
    backgroundColor: '#0e0e10',
    width: '100%',
    padding: 30,
    paddingTop: 60,
  },
  content: {
    flex: 1,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#a6a6a6',
    marginBottom: 24,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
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
  countryCodeText: {
    color: '#464646',
    fontSize: 14,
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
  phoneIcon: {
    width: 20,
    height: 20,
  },
  passwordContainer: {
    backgroundColor: '#17191f',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 48,
  },
  eyeIcon: {
    padding: 10,
  },
  icon: {
    width: 20,
    height: 20,
  },
  forgotPassword: {
    color: '#bac848',
    fontSize: 12,
    alignSelf: 'flex-end',
  },
  loginButton: {
    backgroundColor: '#bac848',
    borderRadius: 8,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  loginButtonText: {
    color: '#0e0e10',
    fontSize: 16,
    fontWeight: '500',
  },
  createAccount: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
    color: '#a6a6a6',
  },
  createAccountLink: {
    fontFamily: 'Poppins',
    color: '#bac848',
  },
  footer: {
    width: '100%',
    marginTop: 'auto',
    gap: 20,
  },
  error: {
    color: 'red',
    fontSize: 12,
    textAlign: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  emailInputContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  iconContainer: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
});
