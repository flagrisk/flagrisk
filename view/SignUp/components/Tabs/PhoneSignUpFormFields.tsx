import React, { useState } from 'react';
import { View, StyleSheet, Image, Pressable } from 'react-native';

import { Button } from '~/components/ui/button';
import { Checkbox } from '~/components/ui/checkbox';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';

interface CreateAccountComponentProps {
  style?: object;
}

export const PhoneSignUpFormFields: React.FC<CreateAccountComponentProps> = ({ style }) => {
  const [activeTab, setActiveTab] = useState('phone');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        {/* Form */}
        <View style={styles.form}>
          <Input placeholder="Name" style={styles.input} />

          <View style={styles.phoneInput}>
            <View style={styles.countryCode}>
              <Text style={styles.countryCodeText}>+62</Text>
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/subtract.png',
                }}
                style={styles.dropdownIcon}
              />
            </View>
            <Input placeholder="phone number" style={styles.phoneNumberInput} />
          </View>

          <View style={styles.passwordContainer}>
            <Input placeholder="Password" secureTextEntry={!showPassword} style={styles.input} />
            <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/mdi-eye-3.png',
                }}
                style={styles.icon}
              />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  tabText: {
    color: '#666C6C',
    fontSize: 14,
  },
  activeTabText: {
    color: '#A7A7A7',
  },
  form: {
    gap: 16,
  },
  input: {
    backgroundColor: '#17191F',
    borderRadius: 8,
    height: 48,
    color: '#757A86',
    paddingHorizontal: 20,
    borderColor: '#e1dfdf21',
  },
  phoneInput: {
    flexDirection: 'row',
    gap: 12,
    borderColor: '#e1dfdf21',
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
  dropdownIcon: {
    width: 12,
    height: 7,
  },
  phoneNumberInput: {
    flex: 1,
    backgroundColor: '#17191F',
    borderRadius: 8,
  },
  passwordContainer: {
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    right: 20,
    top: 12,
  },
  icon: {
    width: 24,
    height: 24,
  },
  termsContainer: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    paddingHorizontal: 8,
  },
  termsText: {
    color: 'rgba(255, 255, 255, 0.48)',
    fontSize: 12,
    flex: 1,
  },
  footer: {
    marginTop: 'auto',
    gap: 23,
    alignItems: 'center',
  },
});
