import { Mail, Phone } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface OptionsViewProps {
  onEmailPress: () => void;
  onPhonebookPress: () => void;
}

export const OptionsView = ({ onEmailPress, onPhonebookPress }: OptionsViewProps) => (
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
    </View>
  </>
);

const styles = StyleSheet.create({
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
});
