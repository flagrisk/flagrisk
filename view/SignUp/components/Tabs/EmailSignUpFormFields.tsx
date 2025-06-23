import React, { useState } from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { View, TextInput, Image, StyleSheet, TouchableOpacity } from 'react-native';

import { GREY_COLOR } from '~/lib/colors';

export const EmailSignUpFormFields: React.FC = () => {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.formContainer}>
      <View style={styles.inputContainer}>
        <Controller
          control={control}
          name="fullName"
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Name"
              placeholderTextColor={GREY_COLOR}
              value={value}
              onChangeText={onChange}
            />
          )}
        />
        <Image
          source={{
            uri: 'https://dashboard.codeparrot.ai/api/image/Z6qSN_rycnbNR_nQ/prime-us.png',
          }}
          style={styles.icon}
        />
      </View>

      <View style={styles.inputContainer}>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor={GREY_COLOR}
              keyboardType="email-address"
              value={value}
              onChangeText={onChange}
            />
          )}
        />
        <Image
          source={{
            uri: 'https://dashboard.codeparrot.ai/api/image/Z6qSN_rycnbNR_nQ/ic-round.png',
          }}
          style={styles.icon}
        />
      </View>

      <View style={styles.inputContainer}>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={GREY_COLOR}
              secureTextEntry={!showPassword}
              value={value}
              onChangeText={onChange}
            />
          )}
        />
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={styles.iconContainer}>
          <Image
            source={{
              uri: 'https://dashboard.codeparrot.ai/api/image/Z6qSN_rycnbNR_nQ/mdi-eye.png',
            }}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor={GREY_COLOR}
              secureTextEntry
              value={value}
              onChangeText={onChange}
            />
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    width: '100%',
    flexDirection: 'column',
    gap: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#17191f',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#e1dfdf21',
    height: 48,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontFamily: 'Poppins',
    fontSize: 12,
    padding: 0,
  },
  iconContainer: {
    padding: 4,
  },
  icon: {
    width: 20,
    height: 20,
  },
});
