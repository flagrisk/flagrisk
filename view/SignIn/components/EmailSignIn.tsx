import { MailIcon } from 'lucide-react-native';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { View, StyleSheet, TextInput } from 'react-native';

import { styles as signInStyles } from '../styles';
import { SignInFormData } from '../types';

import { GREY_COLOR } from '~/lib/colors';

export const EmailSignIn: React.FC = () => {
  const { setValue, watch } = useFormContext<SignInFormData>();

  return (
    <View style={signInStyles.inputWrapper}>
      <TextInput
        style={signInStyles.input}
        placeholder="Email Address"
        placeholderTextColor={GREY_COLOR}
        keyboardType="email-address"
        onChangeText={(text) => setValue('email', text)}
        value={watch('email')}
      />
      <MailIcon color={GREY_COLOR} />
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
