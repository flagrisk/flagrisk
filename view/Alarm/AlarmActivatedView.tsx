import { View, Text, TouchableOpacity, Modal, SafeAreaView } from 'react-native';

import { styles } from './styles';

interface AlarmActivatedViewProps {
  visible: boolean;
  onDeactivate: () => void;
}

export const AlarmActivatedView = ({ visible, onDeactivate }: AlarmActivatedViewProps) => {
  return (
    <Modal visible={visible} animationType="fade" transparent={false} statusBarTranslucent={false}>
      <SafeAreaView style={styles.modalContainer}>
        {/* Title Bar */}
        <View style={styles.modalTitleBar}>
          <TouchableOpacity onPress={onDeactivate}>
            <View style={styles.modalBackButton}>
              <Text style={styles.modalBackArrow}>←</Text>
            </View>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Alarm Activated</Text>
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
          <TouchableOpacity style={styles.deactivateButton} onPress={onDeactivate}>
            <Text style={styles.deactivateText}>Deactivate</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
