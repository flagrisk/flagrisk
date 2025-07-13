import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import * as Linking from 'expo-linking';
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Alert, StyleSheet } from 'react-native';

import { PhoneContact } from './ContactList';
import { EmailForm } from '../components/EmailForm';
import { InviteForm } from '../components/InviteForm';
import { OptionsView } from '../components/OptionsView';
import { PhoneForm } from '../components/PhoneForm';

import { useAddToNetwork } from '~/services/database/networkRepository/useAddToNetwork';

type FormMode = 'options' | 'phone' | 'invite' | 'email';

interface AddContactSheetProps {
  onPhonebookPress: () => void;
  onAddContact: (name: string, phone: string, isInvite?: boolean) => void;
  formeType?: FormMode;
  selectedContact?: PhoneContact;
}

export interface AddContactSheetRef {
  expand: () => void;
  prefillContact: (name: string, phone: string) => void;
  isEmailInvite: boolean;
}

const snapPoints = ['50%', '90%'];

export const AddContactSheet = forwardRef<AddContactSheetRef, AddContactSheetProps>(
  (
    { onPhonebookPress, onAddContact, formeType: initialFormeType = 'email', selectedContact },
    ref
  ) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [formMode, setFormMode] = useState<FormMode>(initialFormeType);
    const [name, setName] = useState(selectedContact?.name || '');
    const [phone, setPhone] = useState(selectedContact?.phoneNumbers?.[0]?.number || '');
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
        setFormMode('phone');
        bottomSheetRef.current?.snapToIndex(0);
      },
      isEmailInvite,
    }));

    useEffect(() => {
      if (selectedContact) {
        setName(selectedContact.name);
        setPhone(selectedContact.phoneNumbers?.[0]?.number || '');
      }
    }, [selectedContact]);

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

    // Try to open Gmail app if available, otherwise fallback to default mail app
    const openEmailApp = useCallback((email: string, name: string) => {
      const subject = encodeURIComponent('Join me on FlagRisk');
      const body = encodeURIComponent(
        `Hi ${name},\n\nI'm using FlagRisk and would like to connect with you. You can download the app and join my network.\n\nBest regards`
      );

      const gmailUrl = `googlegmail://co?to=${email}&subject=${subject}&body=${body}`;
      Linking.openURL(gmailUrl).catch(() => {
        Alert.alert('Error', 'Could not open Gmail app');
      });
    }, []);

    const openSMSApp = useCallback((phone: string, name: string) => {
      const message = encodeURIComponent(
        `Hi ${name}, I'm using FlagRisk and would like to connect with you. You can download the app and join my network.`
      );
      const smsUrl = `sms:${phone}?body=${message}`;

      Linking.openURL(smsUrl).catch(() => {
        Alert.alert('Error', 'Could not open SMS app');
      });
    }, []);

    const _addToNetwork = async (contact: string) => {
      try {
        await addToNetwork({ emailOrPhone: contact, peerName: name });
        bottomSheetRef.current?.close();
        onAddContact(name, phone);
      } catch (error: any) {
        console.log('error', JSON.stringify(error, null, 2));
        const code = error.code;

        if (code === 'NF001') {
          // User not found - redirect to email or SMS based on form mode
          if (formMode === 'email') {
            Alert.alert(
              'User Not Found',
              'This email is not registered. Would you like to send them an email invitation?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Send Email', onPress: () => openEmailApp(email, name) },
              ]
            );

            return;
          }

          if (formMode === 'phone') {
            Alert.alert(
              'User Not Found',
              'This phone number is not registered. Would you like to send them an SMS invitation?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Send SMS', onPress: () => openSMSApp(phone, name) },
              ]
            );
          }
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

      if (formMode === 'phone') {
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
        case 'phone':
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
