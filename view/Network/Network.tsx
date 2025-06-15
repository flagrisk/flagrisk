import Ionicons from '@expo/vector-icons/build/Ionicons';
import { useRouter } from 'expo-router';
import { ArrowLeft, Plus } from 'lucide-react-native';
import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import SvgUri from 'react-native-svg-uri';

import { AddContactSheet, AddContactSheetRef } from './components/AddContactSheet';
import { ContactList } from './components/ContactList';
import { useNetwork } from './hooks/useNetwork';
import { NetworkTypeWithAvatar } from './types';
import { generateAvatarUrl } from '../../lib/utils/generateAvartar';

export const Network = () => {
  const router = useRouter();
  const addContactSheetRef = useRef<AddContactSheetRef>(null);
  const { contacts: networkData } = useNetwork();

  const contacts: NetworkTypeWithAvatar[] = networkData.map((contact) => ({
    ...contact,
    avatar: generateAvatarUrl(contact.sender_id),
  }));

  const openAddSheet = () => {
    addContactSheetRef.current?.expand();
  };

  const handlePhonebookPress = () => {
    router.push('/network/phonebook');
  };

  const handleAddContact = (name: string, phone: string) => {
    router.push({
      pathname: '/network/success',
      params: {
        type: 'add',
        name,
      },
    });
  };

  return (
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

      {/* Contact List or Empty State */}
      {contacts.length > 0 ? (
        <ContactList contacts={contacts} />
      ) : (
        <View style={styles.emptyState}>
          <View style={styles.emptyStateIcon}>
            <SvgUri source={require('assets/network-empty.svg')} width={200} height={200} />
          </View>
          <Text style={styles.emptyStateText}>You have no contacts yet</Text>
        </View>
      )}

      {/* Add Button */}
      <TouchableOpacity style={styles.addButton} onPress={openAddSheet}>
        <Plus size={24} color="black" />
      </TouchableOpacity>

      {/* Add Contact Sheet */}
      <AddContactSheet
        ref={addContactSheetRef}
        onPhonebookPress={handlePhonebookPress}
        onAddContact={handleAddContact}
      />
    </SafeAreaView>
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
