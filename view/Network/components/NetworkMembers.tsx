import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

import { NetworkTypeWithAvatar } from '../types';

import { NetworkInvitationStatusToMessage } from '~/lib/enums/NetworkInvitationStatus';

type NetworkMembersProps = {
  contacts: NetworkTypeWithAvatar[];
};

export const NetworkMembers = ({ contacts }: NetworkMembersProps) => {
  const sortedContacts = [...contacts].sort((a, b) => a.peerId.localeCompare(b.peerId));

  return (
    <ScrollView style={styles.container}>
      {sortedContacts.map((contact) => (
        <View key={contact.id} style={styles.contactItem}>
          <View style={styles.avatarContainer}>
            <Image srcSet={contact.avatar} style={styles.avatar} resizeMode="cover" />
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.name}>{contact.peerName}</Text>
            <Text style={styles.subtext}>{NetworkInvitationStatusToMessage[contact.status]}</Text>
          </View>
        </View>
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
