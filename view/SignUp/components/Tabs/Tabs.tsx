import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { EmailSignUpFormFields } from './EmailSignUpFormFields';
import { PhoneSignUpFormFields } from './PhoneSignUpFormFields';
import { SignUpFormData } from '../../types';

interface TabsProps {
  defaultTab?: 'email' | 'phone';
  onTabChange?: (tab: 'email' | 'phone') => void;
}

const Tabs: React.FC<TabsProps> = ({ defaultTab = 'email', onTabChange }) => {
  const { watch, setValue } = useFormContext<SignUpFormData>();
  const activeTab = watch('activeTab');

  const handleTabPress = (tab: 'email' | 'phone') => {
    setValue('activeTab', tab);
    onTabChange?.(tab);
  };

  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'email' && styles.activeTab]}
          onPress={() => handleTabPress('email')}>
          <Text style={[styles.tabText, activeTab === 'email' && styles.activeTabText]}>Email</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'phone' && styles.activeTab]}
          onPress={() => handleTabPress('phone')}>
          <Text style={[styles.tabText, activeTab === 'phone' && styles.activeTabText]}>Phone</Text>
        </TouchableOpacity>
      </View>
      {activeTab === 'phone' && <PhoneSignUpFormFields />}
      {activeTab === 'email' && <EmailSignUpFormFields />}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 33,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 16,
  },
  tab: {
    height: 33,
    paddingHorizontal: 14,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 120,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderColor: '#BAC848',
  },
  tabText: {
    fontFamily: 'Poppins',
    fontSize: 14,
    lineHeight: 21,
    color: '#666C6C',
  },
  activeTabText: {
    color: '#A7A7A7',
  },
});

export default Tabs;
