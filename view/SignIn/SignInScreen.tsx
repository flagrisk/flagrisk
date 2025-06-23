import { useRouter } from 'expo-router';
import { EyeIcon } from 'lucide-react-native';
import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SignUpFormData } from '../SignUp/types';
import { EmailSignIn } from './components/EmailSignIn';
import { PhoneSignIn } from './components/PhoneSignIn';
import { styles } from './styles';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';
import { GREY_COLOR } from '~/lib/colors';
import { HIDE_PHONE_RELATED_FEATURES } from '~/lib/constants';
import { Routes } from '~/lib/enums/Routes';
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
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View
          style={{
            marginTop: 16,
          }}>
          <Text style={styles.title}>Sign In</Text>
          <Text style={styles.subtitle}>Sign in to access your account</Text>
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

          <View style={styles.inputWrapper}>
            <Input
              placeholder="Password"
              secureTextEntry={!showPassword}
              style={styles.input}
              value={password}
              onChangeText={(text) => setValue('password', text)}
              autoCapitalize="none"
              textContentType="password"
              placeholderTextColor={GREY_COLOR}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <EyeIcon color={GREY_COLOR} />
            </Pressable>
          </View>
          <Text style={styles.forgotPassword} onPress={() => router.push(Routes.FORGOT_PASSWORD)}>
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
    </SafeAreaView>
  );
};
