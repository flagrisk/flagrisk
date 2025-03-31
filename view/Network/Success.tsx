import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

export const Success = () => {
  const router = useRouter();
  const { type, name } = useLocalSearchParams<{ type: 'add' | 'invite'; name: string }>();

  const getMessage = () => {
    if (type === 'invite') {
      return `You have successfully sent an invite to ${name}`;
    }
    return 'You have successfully added contact to your network';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.checkCircle}>
          <Check size={96} color="#BAC84C" />
        </View>

        <Text style={styles.message}>{getMessage()}</Text>

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Back to Networks</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  checkCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(186, 200, 76, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  message: {
    color: '#E1DFDF',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 35,
    lineHeight: 24,
  },
  backButton: {
    borderWidth: 1.5,
    borderColor: '#BAC84C',
    paddingVertical: 8,
    paddingHorizontal: 35,
    borderRadius: 19,
  },
  backButtonText: {
    color: '#E1DFDF',
    fontSize: 14,
    fontWeight: '500',
  },
});
