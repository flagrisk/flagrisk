import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';

import { EmailForm } from './EmailForm';
import { InviteForm } from './InviteForm';
import { OptionsView } from './OptionsView';
import { PhoneForm } from './PhoneForm';

import { useAddToNetwork } from '~/services/database/networkRepository/useAddToNetwork';

interface AddContactSheetProps {
  onPhonebookPress: () => void;
  onAddContact: (name: string, phone: string, isInvite?: boolean) => void;
  isInvite?: boolean;
}

export interface AddContactSheetRef {
  expand: () => void;
  prefillContact: (name: string, phone: string) => void;
  isEmailInvite: boolean;
}

// Mock function to check if user exists (replace with actual API call)
const checkUserExists = (email: string): boolean => {
  // For demo purposes, return true if email contains "existing"
  return email.toLowerCase().includes('existing');
};

type FormMode = 'options' | 'add' | 'invite' | 'email';

const snapPoints = ['50%', '90%'];

export const AddContactSheet = forwardRef<AddContactSheetRef, AddContactSheetProps>(
  ({ onPhonebookPress, onAddContact, isInvite: initialIsInvite = false }, ref) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [formMode, setFormMode] = useState<FormMode>(initialIsInvite ? 'invite' : 'options');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [isEmailInvite, setIsEmailInvite] = useState(false);
    const { addToNetwork, isAddingToNextPending } = useAddToNetwork();
    const handleFocus = useCallback(() => {
      bottomSheetRef.current?.snapToIndex(1);
    }, [bottomSheetRef]);

    useImperativeHandle(ref, () => ({
      expand: () => {
        bottomSheetRef.current?.snapToIndex(0);
      },
      prefillContact: (contactName: string, contactPhone: string) => {
        setName(contactName);
        setPhone(contactPhone);
        setFormMode('add');
        bottomSheetRef.current?.snapToIndex(0);
      },
      isEmailInvite,
    }));

    const handleSheetChanges = useCallback((index: number) => {
      if (index === -1) {
        setFormMode('options');
        setName('');
        setPhone('');
        setEmail('');
      }
    }, []);

    const handleEmailPress = useCallback(() => {
      setFormMode('email');
      bottomSheetRef.current?.snapToIndex(0);
    }, []);

    const _addToNetwork = async (contact: string) => {
      try {
        await addToNetwork({ emailOrPhone: contact });
        bottomSheetRef.current?.close();
        Alert.alert('Success', 'Invitation sent to user');
      } catch (error: any) {
        console.log('error', JSON.stringify(error, null, 2));
        const code = error.code;

        if (code === 'NF001') {
          Alert.alert('Error', 'User not found');
          return;
        }
        if (code === 'CF001') {
          Alert.alert('Error', 'You cannot add yourself');
          return;
        }
        if (code === 'CF002') {
          Alert.alert('Info', 'You are already connected or invited');
          return;
        }
        console.error('Unknown error:', error);
        Alert.alert('Error', 'Something went wrong');
      }
    };

    const handleAddContact = useCallback(async () => {
      if (formMode === 'email') {
        await _addToNetwork(email);
      }

      if (formMode === 'add') {
        await _addToNetwork(phone);
      }
    }, [name, phone, email, onAddContact, formMode, isEmailInvite, _addToNetwork]);

    const renderContent = () => {
      switch (formMode) {
        case 'options':
          return (
            <OptionsView onEmailPress={handleEmailPress} onPhonebookPress={onPhonebookPress} />
          );
        case 'invite':
          return (
            <InviteForm
              name={name}
              setName={setName}
              phone={phone}
              onAddContact={handleAddContact}
              isEmailInvite={isEmailInvite}
            />
          );
        case 'email':
          return (
            <EmailForm
              name={name}
              setName={setName}
              email={email}
              setEmail={setEmail}
              onAddContact={handleAddContact}
              onFocus={handleFocus}
              disabled={isAddingToNextPending}
            />
          );
        case 'add':
          return (
            <PhoneForm
              name={name}
              setName={setName}
              phone={phone}
              setPhone={setPhone}
              onAddContact={handleAddContact}
              onFocus={handleFocus}
              disabled={isAddingToNextPending}
            />
          );
        default:
          return null;
      }
    };

    return (
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={-1}
        onChange={handleSheetChanges}
        enablePanDownToClose
        backgroundStyle={styles.modalContent}
        handleIndicatorStyle={styles.modalIndicator}
        keyboardBehavior="interactive"
        android_keyboardInputMode="adjustPan">
        <BottomSheetView style={styles.bottomSheetContent}>{renderContent()}</BottomSheetView>
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  modalContent: {
    backgroundColor: 'rgba(14, 14, 16, 0.95)',
  },
  modalIndicator: {
    width: 36,
    height: 3,
    backgroundColor: '#A8A8A8',
    borderRadius: 3,
    marginTop: 8,
  },
  bottomSheetContent: {
    padding: 24,
  },
});
