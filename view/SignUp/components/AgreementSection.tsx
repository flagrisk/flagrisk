import React from 'react';
import { useFormContext } from 'react-hook-form';
import { View, StyleSheet } from 'react-native';

import { Checkbox } from '~/components/ui/checkbox';
import { Text } from '~/components/ui/text';

const AgreementSection: React.FC = () => {
  const { setValue, watch } = useFormContext();
  const agreed = watch('agreeToTerms');

  return (
    <View style={styles.container}>
      <Checkbox checked={agreed} onCheckedChange={(checked) => setValue('agreeToTerms', checked)} />
      <Text style={styles.text}>
        By Continuing, you agree to the <Text style={styles.link}>Terms and Conditions</Text> and{' '}
        <Text style={styles.link}>Privacy Policy</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minWidth: 311,
    paddingVertical: 6,
  },
  text: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    fontFamily: 'Poppins',
    color: '#a6a6a6',
  },
  link: {
    color: '#a6a6a6',
    textDecorationLine: 'underline',
  },
});

export default AgreementSection;
