import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

export default function SubscriptionPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Title Bar */}
      <View style={styles.titleBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Subscription</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Coming Soon</Text>
        <Text style={styles.description}>
          We're working on something exciting! Stay tuned for our subscription features.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 59,
  },
  backButton: {
    padding: 8,
  },
  title: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  description: {
    fontSize: 18,
    color: '#A3A3A3',
    textAlign: 'center',
    lineHeight: 24,
  },
});
