import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Image } from 'react-native';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';
import { LoginMethod, LoginMethods } from '~/types/types';

interface ForgotPasswordScreenProps {
  style?: object;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ style }) => {
  const [activeTab, setActiveTab] = useState<LoginMethod>(LoginMethods.email);
  const [countryCode, setCountryCode] = useState('62');
  const router = useRouter();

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
        {activeTab === LoginMethods.email ? (
          <View style={styles.inputContainer}>
            <View style={styles.emailInput}>
              <Input placeholder="Email Address" style={styles.input} />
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
                  onChangeText={setCountryCode}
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
                <Input placeholder="Phone number" style={styles.input} />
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

      <Button style={styles.sendButton}>
        <Text style={styles.sendButtonText}>Recover Password</Text>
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
