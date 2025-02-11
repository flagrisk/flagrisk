import React from 'react';
import { View, StyleSheet, Image } from 'react-native';

import { Button } from '~/components/ui/button';
import { Text } from '~/components/ui/text';

interface RecoverPasswordSuccessScreenProps {
  style?: object;
}

export const RecoverPasswordSuccessScreen: React.FC<RecoverPasswordSuccessScreenProps> = ({
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        <Image
          source={{
            uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/bi-check.png',
          }}
          style={styles.checkIcon}
        />

        <View style={styles.textContainer}>
          <Text style={styles.title}>Successful</Text>
          <Text style={styles.description}>
            You have successfully created a new password. Tap on SIGN IN to access you account
          </Text>
        </View>

        <Button onPress={() => {}} style={styles.signInButton}>
          <Text style={styles.buttonText}>Sign In</Text>
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e10',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  content: {
    alignItems: 'center',
  },
  checkIcon: {
    width: 120,
    height: 120,
    marginBottom: 40,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontFamily: 'Poppins',
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 32,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
    color: '#a6a6a6',
    textAlign: 'center',
    maxWidth: 311,
  },
  signInButton: {
    width: 332,
    height: 56,
    backgroundColor: '#bac848',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Poppins',
    fontSize: 16,
    fontWeight: '500',
    color: '#0e0e10',
    textTransform: 'uppercase',
  },
});

RecoverPasswordSuccessScreen.defaultProps = {
  style: {},
};
