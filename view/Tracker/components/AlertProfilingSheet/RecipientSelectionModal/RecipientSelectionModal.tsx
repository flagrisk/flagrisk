import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Image, ScrollView } from 'react-native';

import { styles } from './styles';

import { NetworkInvitationStatus } from '~/lib/enums/NetworkInvitationStatus';
import { generateAvatarUrl } from '~/lib/utils/generateAvartar';
import { useNetwork } from '~/view/Network/hooks/useNetwork';
import { NetworkTypeWithAvatar } from '~/view/Network/types';

export type RecipientOption = {
  id: string;
  name: string;
  avatar?: string;
};

export type RecipientSelectionSheetRef = {
  expand: () => void;
  collapse: () => void;
};

type RecipientSelectionModalProps = {
  selectedRecipients: RecipientOption[];
  onSelectRecipients: (recipients: RecipientOption[]) => void;
};

export const RecipientSelectionModal = forwardRef<
  RecipientSelectionSheetRef,
  RecipientSelectionModalProps
>(({ selectedRecipients, onSelectRecipients }, ref) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['50%', '90%'], []);

  const { contacts, isLoading } = useNetwork({
    status: NetworkInvitationStatus.ACCEPTED,
  });

  const handleSelectRecipient = (contact: NetworkTypeWithAvatar) => {
    const recipient: RecipientOption = {
      id: contact.sender_id,
      name: contact.sender_id,
      avatar: contact.avatar,
    };

    const isSelected = selectedRecipients.some((r) => r.id === recipient.id);
    if (isSelected) {
      onSelectRecipients(selectedRecipients.filter((r) => r.id !== recipient.id));
    } else {
      onSelectRecipients([...selectedRecipients, recipient]);
    }
  };

  const handleClose = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  useImperativeHandle(ref, () => ({
    expand: () => {
      bottomSheetRef.current?.present();
    },
    collapse: () => {
      bottomSheetRef.current?.dismiss();
    },
  }));

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.handleIndicator}>
      <BottomSheetView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Select Recipients</Text>
          <TouchableOpacity onPress={handleClose}>
            <Ionicons name="close" size={24} color="#A8A8A8" />
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#BAC84C" />
          </View>
        ) : (
          <ScrollView
            style={styles.recipientList}
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator>
            {contacts.map((contact) => {
              const isSelected = selectedRecipients.some((r) => r.id === contact.id);
              return (
                <View key={contact.id} style={styles.recipientOptionContainer}>
                  <TouchableOpacity
                    style={[styles.recipientOption, isSelected && styles.selectedRecipientOption]}
                    onPress={() => handleSelectRecipient(contact)}>
                    <Image
                      source={{ uri: generateAvatarUrl(contact.avatar) }}
                      style={styles.avatar}
                    />
                    <Text style={styles.recipientName} numberOfLines={1}>
                      {contact.sender_id}
                    </Text>
                    {isSelected && <Ionicons name="checkmark-circle" size={24} color="#BAC84C" />}
                  </TouchableOpacity>
                </View>
              );
            })}
          </ScrollView>
        )}
      </BottomSheetView>
    </BottomSheetModal>
  );
});
