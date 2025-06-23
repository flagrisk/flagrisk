import { useRouter } from 'expo-router';
import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { View, StyleSheet, Alert, KeyboardAvoidingView, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AgreementSection from './components/AgreementSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import Tabs from './components/Tabs/Tabs';
import { SignUpFormData } from './types';

import { useAuth } from '~/lib/hooks/useAuth';
import { LoginMethods } from '~/types/types';

export const SignUpScreen = () => {
  const methods = useForm<SignUpFormData>({
    defaultValues: {
      email: '',
      fullName: '',
      phone: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
      activeTab: LoginMethods.email,
    },
  });
  const router = useRouter();
  const { signUpWithEmail, signUpWithPhone, loading } = useAuth();

  const onSubmit = async (data: SignUpFormData) => {
    const validationErrors = [];

    if (data.activeTab === LoginMethods.email) {
      if (!data.email) validationErrors.push('Email is required');
      if (!data.password) validationErrors.push('Password is required');
      if (!data.confirmPassword) validationErrors.push('Please confirm your password');
      if (!data.agreeToTerms) validationErrors.push('You must agree to the terms and conditions');
      if (data.password !== data.confirmPassword) validationErrors.push('Passwords do not match');
      if (!data.fullName) validationErrors.push('Name is required');
    }

    if (data.activeTab === LoginMethods.phone) {
      if (!data.phone) validationErrors.push('Phone number is required');
      if (!data.password) validationErrors.push('Password is required');
      if (!data.confirmPassword) validationErrors.push('Please confirm your password');
      if (!data.agreeToTerms) validationErrors.push('You must agree to the terms and conditions');
      if (data.password !== data.confirmPassword) validationErrors.push('Passwords do not match');
      if (!data.fullName) validationErrors.push('Name is required');
    }

    if (validationErrors.length > 0) {
      Alert.alert('Validation Error', validationErrors.join('\n'));
      return;
    }

    try {
      if (data.email) {
        await signUpWithEmail({
          email: data.email,
          password: data.password,
          fullName: data.fullName,
        });
        router.push('/signup-success');
        return;
      }
      if (data.phone) {
        await signUpWithPhone({
          countryCode: data.countryCode,
          phoneNumber: data.phone,
          password: data.password,
          fullName: data.fullName,
        });
        router.push('/signup-success');
      }
    } catch (error) {
      console.error('Sign up error:', error);
    }
  };

  return (
    <FormProvider {...methods}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView behavior="height">
          <ScrollView
            style={{
              padding: 30,
            }}>
            <View className="flex w-full flex-1">
              <Header />
              <Tabs />
              <AgreementSection />
            </View>
            <View className="flex w-full overflow-y-auto">
              <Footer loading={loading} onSubmit={methods.handleSubmit(onSubmit)} />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </FormProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#0e0e10',
    width: '100%',
  },
});
