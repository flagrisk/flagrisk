import * as Contacts from 'expo-contacts';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

import { SearchBar } from '../components/SearchBar';

import { generateAvatarUrl } from '~/lib/utils/generateAvartar';

export type PhoneContact = Contacts.Contact & {
  avatar: string;
};

export const ContactList = ({
  onContactSelect,
}: {
  onContactSelect: (contact: PhoneContact) => void;
}) => {
  const [phoneContacts, setPhoneContacts] = useState<PhoneContact[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    (async () => {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status === 'granted') {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.Name],
        });
        const dataWithAvatar = data.map((contact) => ({
          ...contact,
          avatar: generateAvatarUrl(contact.name),
        }));
        const sortedContacts = dataWithAvatar.sort((a, b) => a.name.localeCompare(b.name));
        setPhoneContacts(sortedContacts);
      }
    })();
  }, []);

  const filteredContacts = phoneContacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      <ScrollView style={styles.container}>
        {filteredContacts.map((contact) => (
          <TouchableOpacity
            key={contact.id}
            style={styles.contactItem}
            onPress={() => onContactSelect(contact)}>
            <View style={styles.avatarContainer}>
              <Image srcSet={contact.avatar} style={styles.avatar} resizeMode="cover" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.name}>{contact.name}</Text>
              <Text style={styles.subtext}>{contact.phoneNumbers?.[0]?.number}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(26, 26, 28, 0.8)',
  },
  avatarContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 33,
    backgroundColor: '#2A2A2A', // Fallback background color
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  contactInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    color: '#D9D9D9',
    marginBottom: 6,
  },
  subtext: {
    fontSize: 12,
    color: '#656565',
  },
});
