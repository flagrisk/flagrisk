import React from 'react';
import { View, StyleSheet } from 'react-native';

import { Text } from '~/components/ui/text';

const Header: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Create an account to get started</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#0e0e10',
    paddingTop: 40,
  },
  statusBar: {
    height: 44,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  time: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    lineHeight: 16,
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  mobileSignal: {
    width: 18,
    height: 10,
  },
  wifi: {
    width: 15.27,
    height: 10.97,
  },
  battery: {
    width: 26.98,
    height: 13,
  },
  titleContainer: {
    gap: 8,
    marginTop: 16,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins',
    fontWeight: '500',
    color: '#FFFFFF',
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins',
    fontWeight: '400',
    color: '#A6A6A6',
    lineHeight: 21,
  },
});

export default Header;
