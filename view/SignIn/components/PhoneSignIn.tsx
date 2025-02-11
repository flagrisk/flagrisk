import React from 'react';
import { useFormContext } from 'react-hook-form';
import { View, StyleSheet, Image, Text } from 'react-native';

import { SignInFormData } from '../types';

import { Input } from '~/components/ui/input';

export const PhoneSignIn: React.FC = () => {
  const { setValue, watch } = useFormContext<SignInFormData>();

  return (
    <View style={styles.phoneInputContainer}>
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
          style={styles.dropdown}
        />
      </View>
      <View style={styles.phoneInput}>
        <Input
          placeholder="phone number"
          style={styles.input}
          value={watch('phone')}
          onChangeText={(text) => setValue('phone', text)}
        />
        <Image
          source={{
            uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/si-phone-2.png',
          }}
          style={styles.phoneIcon}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    backgroundColor: '#17191F',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 48,
  },
  input: {
    flex: 1,
    color: '#757A86',
    fontSize: 12,
  },
  phoneIcon: {
    width: 20,
    height: 20,
  },
});
