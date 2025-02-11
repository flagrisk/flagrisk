import { useRouter } from 'expo-router';
import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { View, StyleSheet, Text } from 'react-native';

import AgreementSection from './components/AgreementSection';
import Footer from './components/Footer';
import Header from './components/Header';
import Tabs from './components/Tabs/Tabs';
import { SignUpFormData } from './types';

import { useAuth } from '~/lib/hooks/useAuth';
import { LoginMethods } from '~/types/types';

const SignUpScreen: React.FC = () => {
  const methods = useForm<SignUpFormData>({
    defaultValues: {
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
      activeTab: LoginMethods.email,
    },
  });
  const router = useRouter();
  const { signUpWithEmail, signUpWithPhone, loading } = useAuth();

  const formValues = methods.watch();
  const disabled =
    formValues.activeTab === LoginMethods.email
      ? !formValues.email ||
        !formValues.password ||
        !formValues.confirmPassword ||
        !formValues.agreeToTerms ||
        formValues.password !== formValues.confirmPassword
      : !formValues.phone ||
        !formValues.password ||
        !formValues.confirmPassword ||
        !formValues.agreeToTerms ||
        formValues.password !== formValues.confirmPassword;

  const onSubmit = async (data: SignUpFormData) => {
    try {
      if (data.email) {
        await signUpWithEmail(data.email, data.password);
        router.push('/signup-success');
        return;
      }
      if (data.phone) {
        await signUpWithPhone({
          countryCode: data.countryCode,
          phoneNumber: data.phone,
          password: data.password,
        });
        router.push('/signup-success');
      }
    } catch (error) {
      console.error('Sign up error:', error);
    }
  };

  return (
    <FormProvider {...methods}>
      <View style={styles.container}>
        <View className="flex w-full flex-1">
          <Header />
          <Tabs />
          <AgreementSection />
        </View>
        <View className="flex w-full">
          <Footer disabled={disabled} loading={loading} onSubmit={methods.handleSubmit(onSubmit)} />
        </View>
      </View>
    </FormProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#0e0e10',
    padding: 30,
  },
});

export default SignUpScreen;
