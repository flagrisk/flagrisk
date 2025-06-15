import { useRouter } from 'expo-router';
import React from 'react';
import { View, StyleSheet, Image } from 'react-native';

import { Button } from '~/components/ui/button';
import { Text } from '~/components/ui/text';
import { Routes } from '~/lib/enums/Routes';

interface SignUpSuccessScreenProps {
  style?: object;
}

export const SignUpSuccessScreen = ({ style }: SignUpSuccessScreenProps) => {
  const router = useRouter();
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
            You have successfully created an account. A verification email has been sent to you.
          </Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Button
          onPress={() => {
            router.replace(Routes.SIGN_IN);
          }}
          style={styles.signInButton}>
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
    paddingVertical: 60,
    flexDirection: 'column',
  },
  content: {
    alignItems: 'center',
    flex: 1,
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
    width: '100%',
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
  footer: {
    width: '100%',
    marginTop: 'auto',
    gap: 20,
  },
});

SignUpSuccessScreen.defaultProps = {
  style: {},
};
