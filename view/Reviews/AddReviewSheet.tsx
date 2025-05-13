import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Keyboard } from 'react-native';

interface AddReviewSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetMethods | null>;
  onClose: () => void;
  onSubmit: (review: string) => void;
}

export const AddReviewSheet: React.FC<AddReviewSheetProps> = ({
  bottomSheetRef,
  onClose,
  onSubmit,
}) => {
  const [review, setReview] = useState('');
  const snapPoints = useMemo(() => ['40%', '90%'], []);

  const handleFocus = useCallback(() => {
    bottomSheetRef.current?.snapToIndex(1);
  }, [bottomSheetRef]);

  const handleBlur = useCallback(() => {
    bottomSheetRef.current?.snapToIndex(0);
  }, [bottomSheetRef]);

  const handleSubmit = () => {
    if (!review.trim()) return;

    // Dismiss keyboard and close sheet
    Keyboard.dismiss();
    bottomSheetRef.current?.close();

    // Submit after sheet is closed
    setTimeout(() => {
      onSubmit(review);
      setReview('');
    }, 100);
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      index={0}
      enablePanDownToClose
      onClose={onClose}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.indicator}
      keyboardBehavior="interactive"
      android_keyboardInputMode="adjustPan">
      <BottomSheetView style={styles.container}>
        <View style={styles.backgroundGradient} />
        <View style={styles.content}>
          <Text style={styles.title}>Give update on this Risk</Text>
          <View style={styles.divider} />

          <View style={styles.updateSection}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Add your update"
                placeholderTextColor="#757C86"
                value={review}
                onChangeText={setReview}
                multiline
                numberOfLines={5}
                textAlignVertical="top"
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitButtonText}>Submit Review</Text>
            </TouchableOpacity>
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
    gap: 32,
  },
  inputContainer: {
    backgroundColor: '#111218',
    borderRadius: 8,
    padding: 20,
    minHeight: 120,
  },
  input: {
    color: '#757C86',
    fontSize: 16,
    flex: 1,
    height: 100,
  },
  submitButton: {
    backgroundColor: '#BAC84C',
    height: 56,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 6,
  },
  submitButtonText: {
    color: '#0E0D10',
    fontSize: 16,
    fontWeight: '600',
  },
});
