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
  onAddContact: (name: string, phone: string) => void;
  isInvite?: boolean;
}

export interface AddContactSheetRef {
  expand: () => void;
  prefillContact: (name: string, phone: string) => void;
}

export const AddContactSheet = forwardRef<AddContactSheetRef, AddContactSheetProps>(
  ({ onAddManually, onPhonebookPress, onAddContact, isInvite = false }, ref) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const snapPoints = useMemo(() => ['45%'], []);

    useImperativeHandle(ref, () => ({
      expand: () => {
        bottomSheetRef.current?.expand();
      },
      prefillContact: (contactName: string, contactPhone: string) => {
        setName(contactName);
        setPhone(contactPhone);
        setShowAddForm(true);
        bottomSheetRef.current?.expand();
      },
    }));

    const handleSheetChanges = useCallback((index: number) => {
      if (index === -1) {
        setShowAddForm(false);
        setName('');
        setPhone('');
        Keyboard.dismiss();
      }
    }, []);

    const handleAddManually = useCallback(() => {
      setShowAddForm(true);
    }, []);

    const handleAddContact = useCallback(() => {
      if (name && phone) {
        Keyboard.dismiss();
        bottomSheetRef.current?.close();
        onAddContact(name, phone);
      }
    }, [name, phone, onAddContact]);

    return (
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={-1}
        onChange={handleSheetChanges}
        enablePanDownToClose
        backgroundStyle={styles.modalContent}
        handleIndicatorStyle={styles.modalIndicator}>
        <BottomSheetView style={styles.bottomSheetContent}>
          {!showAddForm ? (
            <>
              <Text style={styles.modalTitle}>Add From</Text>
              <View style={styles.optionsContainer}>
                <TouchableOpacity style={styles.optionItem}>
                  <Mail size={20} color="#686B72" />
                  <Text style={styles.optionText}>Email</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.optionItem} onPress={onPhonebookPress}>
                  <Phone size={20} color="#686B72" />
                  <Text style={styles.optionText}>Phonebook</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.optionItem} onPress={handleAddManually}>
                  <Edit size={20} color="#686B72" />
                  <Text style={styles.optionText}>Add Manually</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : isInvite ? (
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
                    <Phone size={20} color="#686B72" />
                    <TextInput
                      style={[styles.input, styles.disabledInput]}
                      placeholder="Phone"
                      placeholderTextColor="#686B72"
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                      returnKeyType="done"
                      onSubmitEditing={Keyboard.dismiss}
                      editable={false}
                    />
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.addContactButton,
                      (!name || !phone) && styles.addContactButtonDisabled,
                    ]}
                    onPress={handleAddContact}
                    disabled={!name || !phone}>
                    <Text style={styles.addContactButtonText}>Send Invite</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableWithoutFeedback>
          ) : (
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
                    style={[
                      styles.addContactButton,
                      (!name || !phone) && styles.addContactButtonDisabled,
                    ]}
                    onPress={handleAddContact}
                    disabled={!name || !phone}>
                    <Text style={styles.addContactButtonText}>Add to Network</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableWithoutFeedback>
          )}
        </BottomSheetView>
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
