import { useRoute } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, StyleSheet } from 'react-native';

import { Button } from '~/components/ui/button';
import { Text } from '~/components/ui/text';

const Footer: React.FC = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Button style={styles.createAccountButton} onPress={() => {}}>
        <Text style={styles.buttonText}>Create Account</Text>
      </Button>
      <View style={styles.signInContainer}>
        <Text style={styles.signInText}>
          Already have an account?{' '}
          <Text
            style={styles.signInLink}
            onPress={() => {
              router.navigate('/signin');
            }}>
            Sign In
          </Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 100,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 23,
  },
  createAccountButton: {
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
    lineHeight: 16,
  },
  signInContainer: {
    width: '100%',
    alignItems: 'center',
  },
  signInText: {
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: '400',
    color: '#a6a6a6',
    lineHeight: 21,
  },
  signInLink: {
    color: '#bac848',
    textDecorationLine: 'underline',
  },
});

export default Footer;
