import { Search } from 'lucide-react-native';
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export const SearchBar = ({ value, onChangeText }: SearchBarProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Search size={20} color="#BBBBBB" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Search contacts"
          placeholderTextColor="#BBBBBB"
          value={value}
          onChangeText={onChangeText}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171819',
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 40,
  },
  icon: {
    marginRight: 10,
    opacity: 0.34,
  },
  input: {
    flex: 1,
    color: '#BBBBBB',
    fontSize: 16,
    opacity: 0.34,
  },
});
