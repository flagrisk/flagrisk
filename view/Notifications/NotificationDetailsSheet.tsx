import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import React, { useCallback, useMemo, forwardRef, useImperativeHandle } from 'react';
import { StyleSheet } from 'react-native';

import { getNotificationContent } from './components/NotificationContentStrategy';
import { Notification } from './types';

export type NotificationDetailsSheetRef = {
  expand: () => void;
  collapse: () => void;
};

type Props = {
  notification: Notification;
  onAccept?: () => void;
  onReject?: () => void;
  onCall?: () => void;
  onBackToNotifications?: () => void;
};

export const NotificationDetailsSheet = forwardRef<NotificationDetailsSheetRef, Props>(
  ({ notification, onAccept, onReject, onCall, onBackToNotifications }, ref) => {
    const bottomSheetRef = React.useRef<BottomSheet>(null);
    const snapPoints = useMemo(() => ['50%'], []);

    useImperativeHandle(ref, () => ({
      expand: () => {
        bottomSheetRef.current?.expand();
      },
      collapse: () => {
        bottomSheetRef.current?.close();
      },
    }));

    const handleSheetChanges = useCallback((index: number) => {
      console.log('handleSheetChanges', index);
    }, []);

    return (
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        enablePanDownToClose
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.modalIndicator}>
        <BottomSheetView style={styles.container}>
          {getNotificationContent({
            notification,
            onAccept,
            onReject,
            onCall,
            onBackToNotifications,
          })}
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: '#0E0E10',
  },
  modalIndicator: {
    width: 36,
    height: 3,
    backgroundColor: '#A8A8A8',
    borderRadius: 3,
    marginTop: 8,
  },
  container: {
    flex: 1,
    padding: 24,
  },
});
