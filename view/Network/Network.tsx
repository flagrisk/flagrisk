import Ionicons from '@expo/vector-icons/build/Ionicons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { useRouter } from 'expo-router';
import { ArrowLeft, Settings, Plus, Mail, Phone, Edit, User } from 'lucide-react-native';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SvgUri from 'react-native-svg-uri';

export const Network = () => {
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const snapPoints = useMemo(() => ['45%'], []);

  const handleOpenPress = useCallback(() => {
    bottomSheetRef.current?.expand();
  }, []);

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
      router.push('/network/success');
    }
  }, [name, phone, router]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        {/* Navigation Bar */}

        {/* Title Bar */}
        <View style={styles.titleBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>Network</Text>
          <View>
            <TouchableOpacity style={[styles.iconCircle, { backgroundColor: '#BAC84C' }]}>
              <Ionicons name="settings-outline" size={16} color="#0F1012" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Empty State */}
        <View style={styles.emptyState}>
          <View style={styles.emptyStateIcon}>
            <SvgUri source={require('assets/network-empty.svg')} width={200} height={200} />
          </View>
          <Text style={styles.emptyStateText}>You have no contacts yet</Text>
        </View>

        {/* Add Button */}
        <TouchableOpacity style={styles.addButton} onPress={handleOpenPress}>
          <Plus size={24} color="black" />
        </TouchableOpacity>

        {/* Bottom Sheet */}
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

                  <TouchableOpacity style={styles.optionItem}>
                    <Phone size={20} color="#686B72" />
                    <Text style={styles.optionText}>Phonebook</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.optionItem} onPress={handleAddManually}>
                    <Edit size={20} color="#686B72" />
                    <Text style={styles.optionText}>Add Manually</Text>
                  </TouchableOpacity>
                </View>
              </>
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
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  navBar: {
    height: 55,
    backgroundColor: 'transparent',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 27,
    height: 54,
  },
  time: {
    color: '#A3A3A3',
    fontSize: 17,
    fontWeight: '600',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  battery: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  },
  batteryBorder: {
    width: 25,
    height: 13,
    borderWidth: 1,
    borderColor: '#A3A3A3',
    borderRadius: 4.3,
  },
  batteryCap: {
    width: 1.3,
    height: 4.1,
    backgroundColor: '#A3A3A3',
    marginLeft: 1,
  },
  batteryCapacity: {
    width: 21,
    height: 9,
    backgroundColor: '#A3A3A3',
    borderRadius: 2.5,
    marginLeft: 2,
    marginTop: 2,
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 59,
    marginTop: 44,
  },
  title: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  settingsButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#B4D04A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 150,
  },
  emptyStateIcon: {
    marginBottom: 15,
  },
  emptyStateText: {
    color: '#A3A3A3',
    fontSize: 16,
    fontWeight: '500',
  },
  addButton: {
    position: 'absolute',
    right: 24,
    bottom: 100,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#B4D04A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#001A1D',
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.2,
    shadowRadius: 50,
    elevation: 5,
    zIndex: 50,
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#BAC84C',
    justifyContent: 'center',
    alignItems: 'center',
  },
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
});
