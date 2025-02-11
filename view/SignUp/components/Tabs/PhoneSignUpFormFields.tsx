import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { TextInput, View, StyleSheet, Image, Pressable } from 'react-native';

import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';

interface CreateAccountComponentProps {
  style?: object;
}

export const PhoneSignUpFormFields: React.FC<CreateAccountComponentProps> = ({ style }) => {
  const { register, setValue, watch } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        {/* Form */}
        <View style={styles.form}>
          <Input placeholder="Name" style={styles.input} />

          <View style={styles.phoneInput}>
            <View style={styles.countryCode}>
              <Input
                style={styles.countryCodeText}
                value={watch('countryCode')}
                onChangeText={(text) => setValue('countryCode', text)}
                placeholder="+62"
              />
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/subtract.png',
                }}
                style={styles.dropdownIcon}
              />
            </View>
            <TextInput
              placeholder="phone number"
              onChangeText={(text) => setValue('phone', text)}
              value={watch('phone')}
              keyboardType="phone-pad"
              style={styles.phoneNumberInput}
            />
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

          <TextInput
            placeholder="Confirm Password"
            onChangeText={(text) => setValue('confirmPassword', text)}
            value={watch('confirmPassword')}
            secureTextEntry
            style={styles.input}
          />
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
});
