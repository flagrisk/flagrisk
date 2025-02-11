import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';

import { Checkbox } from '~/components/ui/checkbox';
import { Text } from '~/components/ui/text';

const AgreementSection: React.FC = () => {
  const [isChecked, setIsChecked] = React.useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setIsChecked(!isChecked)}
        activeOpacity={0.7}>
        <Checkbox checked={isChecked} onCheckedChange={setIsChecked} />
        <Text style={styles.text}>
          By Continuing, you agree to the <Text style={styles.link}>Terms and Conditions</Text> and{' '}
          <Text style={styles.link}>Privacy Policy</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 16,
  },
  checkboxContainer: {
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
