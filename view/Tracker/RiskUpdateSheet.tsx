import { MaterialCommunityIcons } from '@expo/vector-icons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { RiskState } from './components/AlertProfilingSheet/constants';
import { Alert } from './types';

import { useUpdateRisk } from '~/services/database/alertRepository/useUpdateRisk';

interface RiskUpdateSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetMethods | null>;
  onClose: () => void;
  alert?: Alert;
}

export const RiskUpdateSheet: React.FC<RiskUpdateSheetProps> = ({
  bottomSheetRef,
  onClose,
  alert,
}) => {
  const router = useRouter();

  const { updateRisk, isPending } = useUpdateRisk();

  if (!alert) {
    return null;
  }

  const handleFeedbackPress = () => {
    onClose();
    router.push({
      pathname: '/reviews',
      params: {
        alertId: alert.id,
      },
    });
  };

  const onRiskResolved = () => {
    updateRisk({
      id: alert.id,
      riskState: RiskState.Resolved,
    });
    onClose();
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={['40%']}
      index={-1}
      enablePanDownToClose
      onClose={onClose}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.indicator}>
      <BottomSheetView style={styles.container}>
        <View style={styles.backgroundGradient} />
        <View style={styles.content}>
          <Text style={styles.title}>Risk Update</Text>
          <View style={styles.divider} />

          <View style={styles.updateSection}>
            <View style={styles.questionContainer}>
              <Text style={styles.questionText}>Does this risk still exist?</Text>
              <TouchableOpacity style={styles.feedbackButton} onPress={handleFeedbackPress}>
                <Text style={styles.feedbackText}>Feedbacks</Text>
                <MaterialCommunityIcons name="chevron-right" size={20} color="#BAC84C" />
              </TouchableOpacity>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                disabled={isPending}
                style={styles.noButton}
                onPress={onRiskResolved}>
                <Text style={styles.noButtonText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity disabled={isPending} style={styles.yesButton} onPress={onClose}>
                <Text style={styles.yesButtonText}>Yes</Text>
              </TouchableOpacity>
            </View>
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
    color: '#A8A8A8',
    textAlign: 'center',
    marginTop: 15,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(149, 149, 149, 0.13)',
    marginVertical: 15,
  },
  updateSection: {
    flex: 1,
    paddingHorizontal: 16,
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  questionText: {
    fontSize: 20,
    color: '#fff',
    flex: 1,
  },
  feedbackButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  feedbackText: {
    fontSize: 16,
    color: '#BAC84C',
    marginRight: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  noButton: {
    flex: 1,
    height: 56,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#BAC84C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  yesButton: {
    flex: 1,
    height: 56,
    borderRadius: 100,
    backgroundColor: '#BAC84C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noButtonText: {
    color: '#BAC84C',
    fontSize: 16,
    fontWeight: '500',
  },
  yesButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '500',
  },
});
