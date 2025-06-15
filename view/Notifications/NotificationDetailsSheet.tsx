import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Phone } from 'lucide-react-native';
import React, { useCallback, useMemo, forwardRef, useImperativeHandle } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { Notification } from './types';

import {
  NotificationType,
  NotificationTypeColor,
  NotificationTypeToMessage,
} from '~/lib/enums/NotificationType';

export type NotificationDetailsSheetRef = {
  expand: () => void;
  collapse: () => void;
};

type Props = {
  notification: Notification;
  onAccept?: () => void;
  onReject?: () => void;
};

export const NotificationDetailsSheet = forwardRef<NotificationDetailsSheetRef, Props>(
  ({ notification, onAccept, onReject }, ref) => {
    const bottomSheetRef = React.useRef<BottomSheet>(null);
    const snapPoints = useMemo(() => ['50%'], []);

    const senderName = notification.sender_id;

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

    const renderContent = () => {
      if (notification.risk_type === NotificationType.NETWORK_INVITATION) {
        return (
          <>
            <View style={styles.header}>
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: NotificationTypeColor[notification.risk_type] },
                ]}>
                <Text style={styles.avatarText}>
                  {senderName
                    .split(' ')
                    .map((w) => w[0])
                    .join('')}
                </Text>
              </View>
              <Text style={styles.title}>{senderName}</Text>
              <Text style={styles.subtitle}>
                {NotificationTypeToMessage[notification.risk_type]} {senderName}
              </Text>
            </View>

            <View style={styles.content}>
              <TouchableOpacity style={styles.acceptButton} onPress={onAccept}>
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.rejectButton} onPress={onReject}>
                <Text style={styles.rejectButtonText}>Reject</Text>
              </TouchableOpacity>
            </View>
          </>
        );
      }

      return (
        <>
          <View style={styles.header}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: NotificationTypeColor[notification.risk_type] },
              ]}>
              <Text style={styles.avatarText}>
                {senderName
                  .split(' ')
                  .map((w) => w[0])
                  .join('')}
              </Text>
            </View>
            <Text style={styles.title}>{senderName}</Text>
            <Text style={styles.subtitle}>{NotificationTypeToMessage[notification.risk_type]}</Text>
          </View>

          <View style={styles.content}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Severity</Text>
              <Text style={styles.infoValue}>High</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Flagged Point</Text>
              <Text style={styles.infoValue}>41.40338, 2.17403</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Flagged Location</Text>
              <Text style={styles.infoValue}>Andakolo LKJ, NG</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Flagged Time</Text>
              <Text style={styles.infoValue}>26 March, 2022, 8:00pm</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.callButton}>
            <Phone size={20} color="#0E0E10" />
            <Text style={styles.callButtonText}>Call</Text>
          </TouchableOpacity>
        </>
      );
    };

    return (
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        enablePanDownToClose
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.modalIndicator}>
        <BottomSheetView style={styles.container}>{renderContent()}</BottomSheetView>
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
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#222',
    fontWeight: '700',
    fontSize: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#A3A3A3',
  },
  content: {
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(26, 26, 28, 0.8)',
  },
  infoLabel: {
    fontSize: 14,
    color: '#A3A3A3',
  },
  infoValue: {
    fontSize: 14,
    color: '#E0E0E0',
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#BAC84C',
    height: 56,
    borderRadius: 8,
    marginTop: 24,
    gap: 8,
  },
  callButtonText: {
    color: '#0E0E10',
    fontSize: 16,
    fontWeight: '500',
  },
  acceptButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#BAC84C',
    height: 56,
    borderRadius: 8,
    marginTop: 24,
  },
  acceptButtonText: {
    color: '#0E0E10',
    fontSize: 16,
    fontWeight: '500',
  },
  rejectButton: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 8,
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: '#BAC84C',
  },
  rejectButtonText: {
    color: '#BAC84C',
    fontSize: 16,
    fontWeight: '500',
  },
});
