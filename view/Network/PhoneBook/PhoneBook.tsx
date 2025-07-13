import Ionicons from '@expo/vector-icons/build/Ionicons';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, SafeAreaView } from 'react-native';

import { AddContactSheet, AddContactSheetRef } from './AddContactSheet';
import { ContactList, PhoneContact } from './ContactList';

export const PhoneBook = () => {
  const router = useRouter();
  const addContactSheetRef = useRef<AddContactSheetRef>(null);
  const [selectedContact, setSelectedContact] = useState<PhoneContact | null>(null);

  const handlePhonebookPress = () => {
    // Already in phonebook
  };

  const handleAddContact = (name: string, phone: string, isInvite?: boolean) => {
    // Handle adding contact
    router.push({
      pathname: '/network/success',
      params: {
        type: isInvite ? 'invite' : 'add',
        name: selectedContact?.name || name,
      },
    });
  };

  const handleContactSelect = (contact: PhoneContact) => {
    setSelectedContact(contact);
    addContactSheetRef.current?.prefillContact(
      contact.name,
      contact.phoneNumbers?.[0]?.number || ''
    );
  };

  return (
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

      <ContactList onContactSelect={handleContactSelect} />
      {selectedContact && (
        <AddContactSheet
          ref={addContactSheetRef}
          onPhonebookPress={handlePhonebookPress}
          onAddContact={handleAddContact}
          formeType="phone"
          selectedContact={selectedContact}
        />
      )}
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
