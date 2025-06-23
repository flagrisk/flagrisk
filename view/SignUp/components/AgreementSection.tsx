import { useRouter } from 'expo-router';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { View, StyleSheet } from 'react-native';

import { Checkbox } from '~/components/ui/checkbox';
import { Text } from '~/components/ui/text';

const AgreementSection: React.FC = () => {
  const { setValue, watch } = useFormContext();
  const agreed = watch('agreeToTerms');
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Checkbox checked={agreed} onCheckedChange={(checked) => setValue('agreeToTerms', checked)} />
      <Text className="text-xs text-gray-400">
        By continuing you agree to our{' '}
        <Text className="font-bold" onPress={() => router.push('/terms-of-use')}>
          Terms of Use
        </Text>{' '}
        and{' '}
        <Text className="font-bold" onPress={() => router.push('/privacy-policy')}>
          Privacy Policy
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  link: {
    color: '#a6a6a6',
    textDecorationLine: 'underline',
  },
});

export default AgreementSection;
