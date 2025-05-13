import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Keyboard } from 'react-native';

interface ThankYouSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetMethods | null>;
  onClose: () => void;
}

export const ThankYouSheet: React.FC<ThankYouSheetProps> = ({ bottomSheetRef, onClose }) => {
  const snapPoints = useMemo(() => ['25%'], []);

  const handleClose = () => {
    Keyboard.dismiss();
    onClose();
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      index={-1}
      enablePanDownToClose
      onClose={handleClose}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.indicator}>
      <BottomSheetView style={styles.container}>
        <View style={styles.backgroundGradient} />
        <View style={styles.content}>
          <Text style={styles.title}>Thank You</Text>
          <View style={styles.divider} />
          <View style={styles.messageContainer}>
            <Text style={styles.message}>
              Your feedback helps us improve our risk assessment system
            </Text>
          </View>
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  background: {
    backgroundColor: '#000',
  },
  indicator: {
    width: 36,
    height: 3,
    backgroundColor: '#E7ECEF',
    borderRadius: 3,
  },
  container: {
    flex: 1,
  },
  backgroundGradient: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(35, 42, 58, 0.72)',
    opacity: 0.38,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    marginTop: 15,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginVertical: 15,
  },
  messageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 67,
  },
  message: {
    fontSize: 14,
    color: '#DFE2E8',
    textAlign: 'center',
    lineHeight: 20,
  },
});
