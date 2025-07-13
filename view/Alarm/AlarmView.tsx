import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';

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
    <View style={styles.container}>
      {/* Navigation Bar */}
      <View style={styles.navigationBar}>
        <View style={styles.statusBar}>
          <Text style={styles.timeText}>9:41</Text>
          <View style={styles.statusIcons}>
            <View style={styles.signalIcon} />
            <View style={styles.wifiIcon} />
            <View style={styles.batteryIcon} />
          </View>
        </View>
        <View style={styles.divider} />
      </View>

      {/* Title Bar */}
      <View style={styles.titleBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <View style={styles.backButton}>
            <Text style={styles.backArrow}>←</Text>
          </View>
        </TouchableOpacity>
        <Text style={styles.title}>Alarm</Text>
        <View style={styles.rightIcons}>
          <View style={styles.infoIcon}>
            <Text style={styles.infoText}>i</Text>
          </View>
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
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
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 59,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E2E8',
    opacity: 0,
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
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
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
  },
  instructionText: {
    color: '#AAAAAA',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 60,
  },
  warningContainer: {
    marginBottom: 20,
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
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  modalNavigationBar: {
    height: 55,
  },
  modalStatusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: 54,
  },
  modalTimeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalStatusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalSignalIcon: {
    width: 20,
    height: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  modalWifiIcon: {
    width: 18,
    height: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  modalBatteryIcon: {
    width: 28,
    height: 13,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#414758',
    opacity: 0.3,
  },
  modalTitleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 59,
  },
  modalBackButton: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackArrow: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  modalInfoIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#232324',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalInfoText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  shieldContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  shieldOuterRing: {
    position: 'absolute',
    width: 392,
    height: 392,
    borderRadius: 196,
    backgroundColor: 'rgba(25, 14, 52, 0.4)',
    borderWidth: 14,
    borderColor: 'rgba(73, 49, 154, 0.2)',
  },
  shieldMiddleRing: {
    position: 'absolute',
    width: 324,
    height: 324,
    borderRadius: 162,
    backgroundColor: 'rgba(25, 14, 52, 0.4)',
    borderWidth: 2,
    borderColor: 'rgba(73, 49, 154, 0.4)',
  },
  shieldInnerRing: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 1,
    borderColor: '#644D9A',
  },
  shieldCore: {
    position: 'absolute',
    width: 196,
    height: 196,
    borderRadius: 98,
    backgroundColor: 'rgba(47, 26, 97, 0.6)',
  },
  shieldIcon: {
    position: 'absolute',
    width: 114,
    height: 114,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldText: {
    fontSize: 80,
  },
  deactivateContainer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  deactivateButton: {
    backgroundColor: '#CDD84F',
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deactivateText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600',
  },
});
