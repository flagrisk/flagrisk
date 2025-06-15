import { Mail, User } from 'lucide-react-native';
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

interface EmailFormProps {
  name: string;
  setName: (name: string) => void;
  email: string;
  setEmail: (email: string) => void;
  onAddContact: () => void;
  onFocus: () => void;
  disabled: boolean;
}

export const EmailForm = ({
  name,
  setName,
  email,
  setEmail,
  onAddContact,
  onFocus,
  disabled,
}: EmailFormProps) => (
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
            onFocus={onFocus}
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
            onFocus={onFocus}
          />
        </View>

        <TouchableOpacity
          style={[styles.addContactButton, (!name || !email) && styles.addContactButtonDisabled]}
          onPress={onAddContact}
          disabled={!name || !email || disabled}>
          <Text style={styles.addContactButtonText}>
            {disabled ? 'Adding...' : 'Add to Network'}
          </Text>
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
});
