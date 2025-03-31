import Ionicons from '@expo/vector-icons/build/Ionicons';
import { useRouter } from 'expo-router';
import { ArrowLeft, Settings, Plus } from 'lucide-react-native'; // Importing icons from react-native-lucide
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import SvgUri from 'react-native-svg-uri';

export const Network = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Bar */}

      {/* Title Bar */}
      <View style={styles.titleBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="white" /> {/* Replacing Ionicons with Lucide icon */}
        </TouchableOpacity>
        <Text style={styles.title}>Network</Text>
        <View>
          <TouchableOpacity style={[styles.iconCircle, { backgroundColor: '#BAC84C' }]}>
            <Ionicons name="settings-outline" size={16} color="#0F1012" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Empty State */}
      <View style={styles.emptyState}>
        <View style={styles.emptyStateIcon}>
          <SvgUri source={require('assets/network-empty.svg')} width={200} height={200} />
        </View>
        <Text style={styles.emptyStateText}>You have no contacts yet</Text>
      </View>

      {/* Add Button */}
      <TouchableOpacity style={styles.addButton}>
        <Plus size={24} color="black" /> {/* Replacing Ionicons with Lucide icon */}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  navBar: {
    height: 55,
    backgroundColor: 'transparent',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 27,
    height: 54,
  },
  time: {
    color: '#A3A3A3',
    fontSize: 17,
    fontWeight: '600',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  battery: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  },
  batteryBorder: {
    width: 25,
    height: 13,
    borderWidth: 1,
    borderColor: '#A3A3A3',
    borderRadius: 4.3,
  },
  batteryCap: {
    width: 1.3,
    height: 4.1,
    backgroundColor: '#A3A3A3',
    marginLeft: 1,
  },
  batteryCapacity: {
    width: 21,
    height: 9,
    backgroundColor: '#A3A3A3',
    borderRadius: 2.5,
    marginLeft: 2,
    marginTop: 2,
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 59,
  },
  title: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  settingsButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#B4D04A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 150,
  },
  emptyStateIcon: {
    marginBottom: 15,
  },
  emptyStateText: {
    color: '#A3A3A3',
    fontSize: 16,
    fontWeight: '500',
  },
  addButton: {
    position: 'absolute',
    right: 24,
    bottom: 100,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#B4D04A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#001A1D',
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.2,
    shadowRadius: 50,
    elevation: 5,
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#BAC84C',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
