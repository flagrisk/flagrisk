import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Image } from 'react-native';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';
import { LoginMethod, LoginMethods } from '~/types/types';
interface SignInScreenProps {
  style?: object;
}

export const SignInScreen: React.FC<SignInScreenProps> = ({ style }) => {
  const [activeTab, setActiveTab] = useState<LoginMethod>(LoginMethods.email);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>Sign in to access your account</Text>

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
          <Pressable
            style={[styles.tab, activeTab === 'phone' && styles.activeTab]}
            onPress={() => setActiveTab('phone')}>
            <Text style={[styles.tabText, activeTab === 'phone' && styles.activeTabText]}>
              Phone
            </Text>
          </Pressable>
        </View>

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          <View style={styles.phoneInputContainer}>
            <View style={styles.countryCode}>
              <Text style={styles.countryCodeText}>+62</Text>
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/subtract.png',
                }}
                style={styles.dropdown}
              />
            </View>
            <View style={styles.phoneInput}>
              <Input placeholder="phone number" style={styles.input} />
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/si-phone-2.png',
                }}
                style={styles.phoneIcon}
              />
            </View>
          </View>

          <View style={styles.passwordContainer}>
            <Input placeholder="Password" secureTextEntry={!showPassword} style={styles.input} />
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
        </View>
      </View>

      <View style={styles.footer}>
        <Button style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Log In</Text>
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
});
