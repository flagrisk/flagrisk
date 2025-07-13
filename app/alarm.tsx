import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';

const DELAY_LONG_PRESS_IN_SECONDS = 3;

export default function AlarmPage() {
  const router = useRouter();
  const [isPressed, setIsPressed] = useState(false);

  const handleLongPress = () => {
    Alert.alert('Coucou', 'Coucou message');
  };

  const handlePressIn = () => {
    setIsPressed(true);
  };

  const handlePressOut = () => {
    setIsPressed(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Title Bar */}
      <View style={styles.titleBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Alarm</Text>
        <View>
          <TouchableOpacity style={[styles.iconCircle, { backgroundColor: '#BAC84C' }]}>
            <Ionicons name="settings-outline" size={16} color="#0F1012" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        {/* Panic Button */}

        <View className="flex-1">
          <View style={styles.buttonContainer}>
            <View style={styles.outerRing} />
            <View style={styles.middleRing} />
            <TouchableOpacity
              style={[styles.panicButton, isPressed && styles.panicButtonPressed]}
              onLongPress={handleLongPress}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              delayLongPress={DELAY_LONG_PRESS_IN_SECONDS * 1000}>
              <Text style={styles.panicButtonText}>PUSH</Text>
            </TouchableOpacity>
          </View>

          {/* Instructions */}
          <Text style={styles.activateText}>Activate Alarm</Text>
          <Text style={styles.instructionText}>
            Hold button down for {DELAY_LONG_PRESS_IN_SECONDS} seconds
          </Text>

          {/* Warning Icon */}
        </View>
        <View>
          <View style={styles.warningContainer}>
            <View style={styles.warningIcon}>
              <Text style={styles.warningText}>⚠</Text>
            </View>
          </View>
          {/* Warning Text */}
          <View style={styles.warningTextContainer}>
            <Text style={styles.warningMessage}>
              This will send a notification to everyone around you. Use only in extreme risk
              situations to alert people that you may be in danger.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#BAC84C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navigationBar: {
    height: 55,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 54,
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  signalIcon: {
    width: 20,
    height: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  wifiIcon: {
    width: 18,
    height: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  batteryIcon: {
    width: 28,
    height: 13,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#414758',
    opacity: 0.3,
  },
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
  title: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  backButton: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#232324',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  settingsIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#BAB847',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsText: {
    color: '#0F1012',
    fontSize: 12,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 100,
  },
  buttonContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  outerRing: {
    position: 'absolute',
    width: 230,
    height: 230,
    borderRadius: 115,
    borderWidth: 1,
    borderColor: '#C70005',
    opacity: 0,
  },
  middleRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#C70005',
    opacity: 0,
  },
  panicButton: {
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: '#CDD84F',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 8,
  },
  panicButtonPressed: {
    backgroundColor: '#B8C23A',
    transform: [{ scale: 0.95 }],
  },
  panicButtonText: {
    color: '#000000',
    fontSize: 24,
    fontWeight: 'bold',
  },
  activateText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  instructionText: {
    color: '#AAAAAA',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 60,
  },
  warningContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
  warningIcon: {
    width: 46,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  warningText: {
    color: '#4A4A4A',
    fontSize: 24,
  },
  warningTextContainer: {
    paddingHorizontal: 20,
    maxWidth: 360,
  },
  warningMessage: {
    color: '#4A4A4A',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});
