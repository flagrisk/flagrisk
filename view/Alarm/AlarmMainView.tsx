import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';

import { styles } from './styles';
import { useAlarm } from './useAlarm';

interface AlarmMainViewProps {
  onAlarmActivated: () => void;
}

export const AlarmMainView = ({ onAlarmActivated }: AlarmMainViewProps) => {
  const router = useRouter();
  const [isPressed, setIsPressed] = useState(false);
  const { addAlarmNotification } = useAlarm();

  const handleLongPress = () => {
    addAlarmNotification();
    onAlarmActivated();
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
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Alarm</Text>
        <View style={styles.rightIcons}>
          <View style={styles.settingsIcon}>
            <Text style={styles.settingsText}>⚙</Text>
          </View>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>
        {/* Panic Button */}
        <View style={styles.buttonContainer}>
          <View style={styles.outerRing} />
          <View style={styles.middleRing} />
          <TouchableOpacity
            style={[styles.panicButton, isPressed && styles.panicButtonPressed]}
            onLongPress={handleLongPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            delayLongPress={3000}>
            <Text style={styles.panicButtonText}>PUSH</Text>
          </TouchableOpacity>
        </View>

        {/* Instructions */}
        <Text style={styles.activateText}>Activate Alarm</Text>
        <Text style={styles.instructionText}>Hold button down for 3 seconds</Text>

        {/* Warning Icon */}
        <View style={styles.warningContainer}>
          <View style={styles.warningIcon}>
            <Text style={styles.warningText}>⚠</Text>
          </View>
        </View>

        {/* Warning Text */}
        <View style={styles.warningTextContainer}>
          <Text style={styles.warningMessage}>
            Using this feature would cause your phone to ring out loud. Use only in extreme risk
            situations to call people for the danger you may be in
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};
