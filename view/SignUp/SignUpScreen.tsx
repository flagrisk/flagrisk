import React from 'react';
import { View, StyleSheet } from 'react-native';

import AgreementSection from './components/AgreementSection';
import Footer from './components/Footer';
import Header from './components/Header';
import Tabs from './components/Tabs/Tabs';

const SignUpScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <View className="flex w-full flex-1">
        <Header />
        <Tabs />
        <AgreementSection />
      </View>
      <View className="flex w-full">
        <Footer />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#0e0e10',
    padding: 30,
  },
});

export default SignUpScreen;
