import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import React, { useCallback, useMemo, forwardRef, useImperativeHandle } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export type RiskSelectionSheetRef = {
  expand: () => void;
  collapse: () => void;
};

type RiskOption = {
  id: string;
  label: string;
  description: string;
};

const riskOptions: RiskOption[] = [
  {
    id: 'assault',
    label: 'Assault',
    description: 'Physical attack or threat of attack',
  },
  {
    id: 'harassment',
    label: 'Harassment',
    description: 'Persistent unwanted behavior',
  },
  {
    id: 'theft',
    label: 'Theft',
    description: 'Property theft or attempted theft',
  },
  {
    id: 'suspicious',
    label: 'Suspicious Activity',
    description: 'Unusual or concerning behavior',
  },
  {
    id: 'other',
    label: 'Other',
    description: 'Other safety concerns',
  },
];

type Props = {
  onSelectRisk: (risk: RiskOption) => void;
};

export const RiskSelectionSheet = forwardRef<RiskSelectionSheetRef, Props>(
  ({ onSelectRisk }, ref) => {
    const bottomSheetRef = React.useRef<BottomSheetModal>(null);
    const snapPoints = useMemo(() => ['50%'], []);

    useImperativeHandle(ref, () => ({
      expand: () => {
        bottomSheetRef.current?.present();
      },
      collapse: () => {
        bottomSheetRef.current?.dismiss();
      },
    }));

    const renderBackdrop = useCallback(
      (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
      []
    );

    const handleRiskSelect = (risk: RiskOption) => {
      onSelectRisk(risk);
      bottomSheetRef.current?.dismiss();
    };

    return (
      <BottomSheetModal
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.bottomSheetBackground}>
        <View style={styles.container}>
          <Text style={styles.title}>Select Risk Situation</Text>
          <Text style={styles.subtitle}>Choose the type of risk you want to report</Text>

          <View style={styles.optionsContainer}>
            {riskOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.optionButton}
                onPress={() => handleRiskSelect(option)}>
                <Text style={styles.optionLabel}>{option.label}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </BottomSheetModal>
    );
  }
);

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: '#1A1A1A',
  },
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#A8A8A8',
    marginBottom: 24,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    padding: 16,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3D3D3D',
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: '#A8A8A8',
  },
});
