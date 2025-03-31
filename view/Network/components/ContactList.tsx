import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

import { Contact } from '../types';

type ContactListProps = {
  contacts: Contact[];
  onContactSelect: (contact: Contact) => void;
};

export const ContactList = ({ contacts, onContactSelect }: ContactListProps) => {
  const sortedContacts = [...contacts].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <ScrollView style={styles.container}>
      {sortedContacts.map((contact, index) => (
        <TouchableOpacity
          key={contact.id}
          style={styles.contactItem}
          onPress={() => onContactSelect(contact)}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: contact.avatar }} style={styles.avatar} />
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.name}>{contact.name}</Text>
            <Text style={styles.subtext}>
              {contact.status === 'invite' ? 'Invite to FlagRisk' : contact.phone}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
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
  },
  avatar: {
    width: '100%',
    height: '100%',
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
