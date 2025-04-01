import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { AlertProfilingScreen } from '../view/AlertProfiling/AlertProfilingScreen';

export default AlertProfilingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  titleBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 16,
  },
  backButton: {
    padding: 8,
  },
  infoButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 31,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  indicator: {
    width: 36,
    height: 3,
    backgroundColor: '#E7ECEF',
    borderRadius: 3,
    marginBottom: 17,
  },
  headerText: {
    fontSize: 16,
    color: '#A8A8A8',
  },
  section: {
    marginBottom: 24,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: 16,
    color: '#A8A8A8',
  },
  subLabel: {
    fontSize: 14,
    color: '#9D9D9D',
  },
  selectButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#3D3D3D',
    borderRadius: 12,
  },
  selectButtonText: {
    fontSize: 16,
    color: '#8A8A8A',
  },
  attachButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  uploadIconContainer: {
    width: 16,
    height: 16,
    marginRight: 8,
  },
  uploadText: {
    fontSize: 14,
    color: '#4A4A4A',
  },
  sendButton: {
    height: 56,
    backgroundColor: '#BAC84C',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 24,
  },
  sendButtonText: {
    fontSize: 16,
    color: '#0E0F10',
    fontWeight: '500',
  },
});
