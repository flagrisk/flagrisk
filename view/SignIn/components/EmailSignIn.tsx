import React from 'react';
import { useFormContext } from 'react-hook-form';
import { View, StyleSheet, TextInput, Image } from 'react-native';

import { SignInFormData } from '../types';

export const EmailSignIn: React.FC = () => {
  const { setValue, watch } = useFormContext<SignInFormData>();

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#757a86"
          keyboardType="email-address"
          onChangeText={(text) => setValue('email', text)}
          value={watch('email')}
        />
        <View style={styles.iconContainer}>
          <Image
            source={{
              uri: 'https://dashboard.codeparrot.ai/api/image/Z6qSN_rycnbNR_nQ/ic-round.png',
            }}
            style={styles.icon}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    backgroundColor: '#17191F',
    borderRadius: 8,
    height: 48,
    paddingHorizontal: 16,
    color: '#757A86',
    fontSize: 12,
  },
  iconContainer: {
    position: 'absolute',
    right: 16,
    top: 14,
  },
  icon: {
    width: 20,
    height: 20,
  },
});
