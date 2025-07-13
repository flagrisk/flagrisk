import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, SafeAreaView } from 'react-native';

import { styles } from './styles';

export const AlarmView = () => {
  const router = useRouter();
  const [isPressed, setIsPressed] = useState(false);
  const [isAlarmActivated, setIsAlarmActivated] = useState(false);

  const handleLongPress = () => {
    setIsAlarmActivated(true);
  };

  const handlePressIn = () => {
    setIsPressed(true);
  };

  const handlePressOut = () => {
    setIsPressed(false);
  };

  const handleDeactivate = () => {
    setIsAlarmActivated(false);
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

      {/* Alarm Activated Modal */}
      <Modal
        visible={isAlarmActivated}
        animationType="fade"
        transparent={false}
        statusBarTranslucent>
        <View style={styles.modalContainer}>
          {/* Navigation Bar */}
          <View style={styles.modalNavigationBar}>
            <View style={styles.modalStatusBar}>
              <Text style={styles.modalTimeText}>9:41</Text>
              <View style={styles.modalStatusIcons}>
                <View style={styles.modalSignalIcon} />
                <View style={styles.modalWifiIcon} />
                <View style={styles.modalBatteryIcon} />
              </View>
            </View>
            <View style={styles.modalDivider} />
          </View>

          {/* Title Bar */}
          <View style={styles.modalTitleBar}>
            <TouchableOpacity onPress={handleDeactivate}>
              <View style={styles.modalBackButton}>
                <Text style={styles.modalBackArrow}>←</Text>
              </View>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Alarm Activated</Text>
            <View style={styles.modalInfoIcon}>
              <Text style={styles.modalInfoText}>i</Text>
            </View>
          </View>

          {/* Shield Illustration */}
          <View style={styles.shieldContainer}>
            <View style={styles.shieldOuterRing} />
            <View style={styles.shieldMiddleRing} />
            <View style={styles.shieldInnerRing} />
            <View style={styles.shieldCore} />
            <View style={styles.shieldIcon}>
              <Text style={styles.shieldText}>🛡️</Text>
            </View>
          </View>

          {/* Deactivate Button */}
          <View style={styles.deactivateContainer}>
            <TouchableOpacity style={styles.deactivateButton} onPress={handleDeactivate}>
              <Text style={styles.deactivateText}>Deactivate</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
