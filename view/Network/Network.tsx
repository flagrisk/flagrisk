import Ionicons from '@expo/vector-icons/build/Ionicons';
import { useRouter } from 'expo-router';
import { ArrowLeft, Plus } from 'lucide-react-native';
import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SvgUri from 'react-native-svg-uri';

import { AddContactSheet, AddContactSheetRef } from './components/AddContactSheet';

export const Network = () => {
  const router = useRouter();
  const addContactSheetRef = useRef<AddContactSheetRef>(null);

  const handleAddManually = () => {
    addContactSheetRef.current?.expand();
  };

  const handlePhonebookPress = () => {
    router.push('/network/phonebook');
  };

  const handleAddContact = (name: string, phone: string) => {
    // Handle adding contact
    router.push({
      pathname: '/network/success',
      params: {
        type: 'add',
        name,
      },
    });
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        {/* Title Bar */}
        <View style={styles.titleBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="white" />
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
        <TouchableOpacity style={styles.addButton} onPress={handleAddManually}>
          <Plus size={24} color="black" />
        </TouchableOpacity>

        {/* Add Contact Sheet */}
        <AddContactSheet
          ref={addContactSheetRef}
          onAddManually={handleAddManually}
          onPhonebookPress={handlePhonebookPress}
          onAddContact={handleAddContact}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 59,
    marginTop: 44,
  },
  title: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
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
    zIndex: 50,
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
