import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, TextInput, TouchableOpacity, Platform } from 'react-native';

import { styles } from '../styles';

import { Routes } from '~/lib/enums/Routes';
import { useUser } from '~/lib/hooks/useUser';

export const SearchBar = ({
  searchValue,
  setSearchValue,
  cameFromNotification = false,
}: {
  searchValue: string;
  setSearchValue: (value: string) => void;
  cameFromNotification?: boolean;
}) => {
  const router = useRouter();
  const { isConnected } = useUser();

  const onGoBack = () => {
    if (cameFromNotification) {
      // Go back to notifications if we came from there
      router.navigate(Routes.NOTIFICATIONS);
      return;
    }

    if (isConnected) {
      router.navigate(Routes.DASHBOARD);
      return;
    }
    router.navigate(Routes.SIGN_IN);
  };

  const backIconColor = Platform.OS === 'ios' ? '#FFF' : '#000';

  return (
    <View style={styles.topBarContainer}>
      {/* Header/Search Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.backButton} onPress={onGoBack}>
          <Ionicons name="arrow-back" size={24} color={backIconColor} />
        </TouchableOpacity>
      </View>
      <View style={styles.searchBarBlack}>
        <Ionicons name="search" size={22} color="#fff" style={{ marginRight: 10 }} />
        <TextInput
          style={styles.searchInputBlack}
          placeholder="Search any location, risk level"
          placeholderTextColor="#fff"
          value={searchValue}
          onChangeText={setSearchValue}
        />
      </View>
    </View>
  );
};
