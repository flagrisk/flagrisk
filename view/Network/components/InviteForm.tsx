import { Mail, Phone, User } from 'lucide-react-native';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';

interface InviteFormProps {
  name: string;
  setName: (name: string) => void;
  phone: string;
  onAddContact: () => void;
  isEmailInvite?: boolean;
}

export const InviteForm = ({
  name,
  setName,
  phone,
  onAddContact,
  isEmailInvite = false,
}: InviteFormProps) => (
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

const styles = StyleSheet.create({
  modalTitle: {
    color: '#A8A8A8',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 32,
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
