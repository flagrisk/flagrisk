import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';

import { styles } from '../styles';

import { Routes } from '~/lib/enums/Routes';

export const SearchBar = ({
  searchValue,
  setSearchValue,
}: {
  searchValue: string;
  setSearchValue: (value: string) => void;
}) => {
  const router = useRouter();

  const hasPreviousRoute = router.canGoBack();

  const onGoBack = () => {
    if (hasPreviousRoute) {
      router.back();
    }

    router.push(Routes.DASHBOARD);
  };

  return (
    <View style={styles.topBarContainer}>
      {/* Header/Search Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity style={styles.backButton} onPress={onGoBack}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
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
