import Ionicons from '@expo/vector-icons/build/Ionicons';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, SafeAreaView } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AddContactSheet, AddContactSheetRef } from './components/AddContactSheet';
import { ContactList } from './components/ContactList';
import { SearchBar } from './components/SearchBar';
import { Contact } from './types';

const SAMPLE_CONTACTS: Contact[] = [
  {
    id: '101',
    name: 'Ali Adai',
    phone: '123-456-7890',
    avatar: 'https://example.com/avatar1.jpg',
  },
  {
    id: '102',
    name: 'Ada Brian',
    phone: '234-567-8901',
    avatar: 'https://example.com/avatar2.jpg',
  },
  {
    id: '103',
    name: 'Arabb Odoi',
    phone: '345-678-9012',
    avatar: 'https://example.com/avatar3.jpg',
  },
  {
    id: '104',
    name: 'Adiza Bramble',
    phone: '456-789-0123',
    avatar: 'https://example.com/avatar4.jpg',
  },
  {
    id: '105',
    name: 'Ameh Akua',
    phone: '567-890-1234',
    avatar: 'https://example.com/avatar5.jpg',
  },
  {
    id: '106',
    name: 'Bola Ahmed',
    phone: '678-901-2345',
    avatar: 'https://example.com/avatar6.jpg',
  },
  {
    id: '107',
    name: 'Chika Nwosu',
    phone: '789-012-3456',
    avatar: 'https://example.com/avatar7.jpg',
  },
  {
    id: '108',
    name: 'Dami Olaniyi',
    phone: '890-123-4567',
    avatar: 'https://example.com/avatar8.jpg',
  },
  {
    id: '109',
    name: 'Efe Okwu',
    phone: '901-234-5678',
    avatar: 'https://example.com/avatar9.jpg',
  },
  {
    id: '110',
    name: 'Fola Adebayo',
    phone: '012-345-6789',
    avatar: 'https://example.com/avatar10.jpg',
  },
];

export const PhoneBook = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const addContactSheetRef = useRef<AddContactSheetRef>(null);

  const filteredContacts = SAMPLE_CONTACTS.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddManually = () => {
    addContactSheetRef.current?.expand();
  };

  const handlePhonebookPress = () => {
    // Already in phonebook
  };

  const handleAddContact = (name: string, phone: string) => {
    // Handle adding contact
    router.push('/network/success');
  };

  const handleContactSelect = (contact: Contact) => {
    if (contact.phone) {
      addContactSheetRef.current?.prefillContact(contact.name, contact.phone);
    }
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        {/* Title Bar */}
        <View style={styles.titleBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>PhoneBook</Text>
          <View>
            <TouchableOpacity style={[styles.iconCircle, { backgroundColor: '#BAC84C' }]}>
              <Ionicons name="settings-outline" size={16} color="#0F1012" />
            </TouchableOpacity>
          </View>
        </View>

        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        <ContactList contacts={filteredContacts} onContactSelect={handleContactSelect} />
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
  },
  title: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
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
