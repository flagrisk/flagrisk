import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Mail, Phone, Edit, User } from 'lucide-react-native';
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

interface AddContactSheetProps {
  onAddManually: () => void;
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

const OptionsView = ({
  onEmailPress,
  onPhonebookPress,
  onAddManually,
}: {
  onEmailPress: () => void;
  onPhonebookPress: () => void;
  onAddManually: () => void;
}) => (
  <>
    <Text style={styles.modalTitle}>Add From</Text>
    <View style={styles.optionsContainer}>
      <TouchableOpacity style={styles.optionItem} onPress={onEmailPress}>
        <Mail size={20} color="#686B72" />
        <Text style={styles.optionText}>Email</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.optionItem} onPress={onPhonebookPress}>
        <Phone size={20} color="#686B72" />
        <Text style={styles.optionText}>Phonebook</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.optionItem} onPress={onAddManually}>
        <Edit size={20} color="#686B72" />
        <Text style={styles.optionText}>Add Manually</Text>
      </TouchableOpacity>
    </View>
  </>
);

const InviteForm = ({
  name,
  setName,
  phone,
  onAddContact,
  isEmailInvite = false,
}: {
  name: string;
  setName: (name: string) => void;
  phone: string;
  onAddContact: () => void;
  isEmailInvite?: boolean;
}) => (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View>
      <Text style={styles.modalTitle}>Send Invite</Text>
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <User size={20} color="#686B72" />
          <TextInput
            style={styles.input}
            placeholder="Name"
            placeholderTextColor="#686B72"
            value={name}
            onChangeText={setName}
            returnKeyType="next"
          />
        </View>

        <View style={styles.inputContainer}>
          {isEmailInvite ? <Mail size={20} color="#686B72" /> : <Phone size={20} color="#686B72" />}
          <TextInput
            style={[styles.input, styles.disabledInput]}
            placeholder={isEmailInvite ? 'Email' : 'Phone'}
            placeholderTextColor="#686B72"
            value={phone}
            onChangeText={() => {}}
            keyboardType={isEmailInvite ? 'email-address' : 'phone-pad'}
            autoCapitalize={isEmailInvite ? 'none' : undefined}
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
            editable={false}
          />
        </View>

        <TouchableOpacity
          style={[styles.addContactButton, (!name || !phone) && styles.addContactButtonDisabled]}
          onPress={onAddContact}
          disabled={!name || !phone}>
          <Text style={styles.addContactButtonText}>Send Invite</Text>
        </TouchableOpacity>
      </View>
    </View>
  </TouchableWithoutFeedback>
);

const EmailForm = ({
  name,
  setName,
  email,
  setEmail,
  onAddContact,
}: {
  name: string;
  setName: (name: string) => void;
  email: string;
  setEmail: (email: string) => void;
  onAddContact: () => void;
}) => (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View>
      <Text style={styles.modalTitle}>Add Contact</Text>
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <User size={20} color="#686B72" />
          <TextInput
            style={styles.input}
            placeholder="Name"
            placeholderTextColor="#686B72"
            value={name}
            onChangeText={setName}
            returnKeyType="next"
          />
        </View>

        <View style={styles.inputContainer}>
          <Mail size={20} color="#686B72" />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#686B72"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
          />
        </View>

        <TouchableOpacity
          style={[styles.addContactButton, (!name || !email) && styles.addContactButtonDisabled]}
          onPress={onAddContact}
          disabled={!name || !email}>
          <Text style={styles.addContactButtonText}>Add to Network</Text>
        </TouchableOpacity>
      </View>
    </View>
  </TouchableWithoutFeedback>
);

const AddForm = ({
  name,
  setName,
  phone,
  setPhone,
  onAddContact,
}: {
  name: string;
  setName: (name: string) => void;
  phone: string;
  setPhone: (phone: string) => void;
  onAddContact: () => void;
}) => (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View>
      <Text style={styles.modalTitle}>Add Contact</Text>
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
          <User size={20} color="#686B72" />
          <TextInput
            style={styles.input}
            placeholder="Name"
            placeholderTextColor="#686B72"
            value={name}
            onChangeText={setName}
            returnKeyType="next"
          />
        </View>

        <View style={styles.inputContainer}>
          <Phone size={20} color="#686B72" />
          <TextInput
            style={styles.input}
            placeholder="Phone"
            placeholderTextColor="#686B72"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
          />
        </View>

        <TouchableOpacity
          style={[styles.addContactButton, (!name || !phone) && styles.addContactButtonDisabled]}
          onPress={onAddContact}
          disabled={!name || !phone}>
          <Text style={styles.addContactButtonText}>Add to Network</Text>
        </TouchableOpacity>
      </View>
    </View>
  </TouchableWithoutFeedback>
);

export const AddContactSheet = forwardRef<AddContactSheetRef, AddContactSheetProps>(
  ({ onAddManually, onPhonebookPress, onAddContact, isInvite: initialIsInvite = false }, ref) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [formMode, setFormMode] = useState<FormMode>(initialIsInvite ? 'invite' : 'options');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [isEmailInvite, setIsEmailInvite] = useState(false);
    const snapPoints = useMemo(() => ['45%'], []);

    useImperativeHandle(ref, () => ({
      expand: () => {
        bottomSheetRef.current?.expand();
      },
      prefillContact: (contactName: string, contactPhone: string) => {
        setName(contactName);
        setPhone(contactPhone);
        setFormMode('add');
        bottomSheetRef.current?.expand();
      },
      isEmailInvite,
    }));

    const handleSheetChanges = useCallback((index: number) => {
      if (index === -1) {
        setFormMode('options');
        setName('');
        setPhone('');
        setEmail('');
        Keyboard.dismiss();
      }
    }, []);

    const handleAddManually = useCallback(() => {
      setFormMode('add');
    }, []);

    const handleEmailPress = useCallback(() => {
      setFormMode('email');
    }, []);

    const handleAddContact = useCallback(() => {
      if (formMode === 'email') {
        if (name && email) {
          const userExists = checkUserExists(email);
          if (userExists) {
            onAddContact(name, email);
            Keyboard.dismiss();
            bottomSheetRef.current?.close();
          } else {
            setPhone(email);
            setIsEmailInvite(true);
            setFormMode('invite');
          }
        }
      } else if (formMode === 'invite') {
        if (name && phone) {
          onAddContact(name, phone, true);
          Keyboard.dismiss();
          bottomSheetRef.current?.close();
        }
      } else {
        if (name && phone) {
          onAddContact(name, phone);
          Keyboard.dismiss();
          bottomSheetRef.current?.close();
        }
      }
    }, [name, phone, email, onAddContact, formMode, isEmailInvite]);

    const renderContent = () => {
      switch (formMode) {
        case 'options':
          return (
            <OptionsView
              onEmailPress={handleEmailPress}
              onPhonebookPress={onPhonebookPress}
              onAddManually={handleAddManually}
            />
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
            />
          );
        case 'add':
          return (
            <AddForm
              name={name}
              setName={setName}
              phone={phone}
              setPhone={setPhone}
              onAddContact={handleAddContact}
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
        handleIndicatorStyle={styles.modalIndicator}>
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
  modalTitle: {
    color: '#A8A8A8',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 32,
  },
  optionsContainer: {
    paddingHorizontal: 32,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(26, 26, 28, 0.8)',
  },
  optionText: {
    color: '#686B72',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  formContainer: {
    gap: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    height: 48,
    backgroundColor: '#171819',
    borderRadius: 8,
  },
  input: {
    flex: 1,
    color: '#686B72',
    fontSize: 16,
    fontWeight: '500',
  },
  addContactButton: {
    height: 56,
    backgroundColor: '#BAC84C',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  addContactButtonDisabled: {
    opacity: 0.5,
  },
  addContactButtonText: {
    color: '#0E0E10',
    fontSize: 16,
    fontWeight: '500',
  },
  disabledInput: {
    opacity: 0.5,
  },
});
