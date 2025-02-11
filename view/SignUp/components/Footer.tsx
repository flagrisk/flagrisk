import { useRouter } from 'expo-router';
import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';

import { Button } from '~/components/ui/button';
import { Text } from '~/components/ui/text';

interface FooterProps {
  onSubmit: () => void;
  loading: boolean;
  disabled?: boolean;
}

const Footer: React.FC<FooterProps> = ({ onSubmit, loading, disabled }) => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Button onPress={onSubmit} style={styles.createAccountButton} disabled={loading || disabled}>
        <Text style={styles.buttonText}>
          {loading ? <ActivityIndicator size="small" color="#0e0e10" /> : 'Create Account'}
        </Text>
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
  buttonText: {
    fontFamily: 'Poppins',
    fontSize: 16,
    fontWeight: '500',
    color: '#0e0e10',
    textTransform: 'uppercase',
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
    fontWeight: 'bold',
  },
  createAccountButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#bac848',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Footer;
