import { router } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

import { Notification } from '../types';

import { NetworkInvitationStatus } from '~/lib/enums/NetworkInvitationStatus';
import {
  NotificationType,
  NotificationTypeColor,
  NotificationTypeToMessage,
} from '~/lib/enums/NotificationType';
import { Routes } from '~/lib/enums/Routes';
import { useUpdateNetworkStatus } from '~/services/database/networkRepository/useUpdateNetworkStatus';

type Props = {
  notification: Notification;
  onBackToNotifications?: () => void;
};

export const NetworkInvitationContent = ({ notification, onBackToNotifications }: Props) => {
  const { mutate: updateNetworkStatus } = useUpdateNetworkStatus();

  const riskType = notification.risk_type as NotificationType;

  const handleAccept = () => {
    updateNetworkStatus(
      { senderId: notification.sender_id, status: NetworkInvitationStatus.ACCEPTED },
      {
        onSuccess: () => {
          Alert.alert('Invitation status updated', 'You have accepted the invitation');
          router.navigate(Routes.NETWORK);
        },
      }
    );
  };

  const handleReject = () => {
    updateNetworkStatus(
      { senderId: notification.sender_id, status: NetworkInvitationStatus.REJECTED },
      {
        onSuccess: () => {
          Alert.alert('Invitation status updated', 'You have rejected the invitation');
          router.navigate(Routes.NETWORK);
        },
      }
    );
  };

  const senderName = notification.sender_id;

  return (
    <>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: NotificationTypeColor[riskType] }]}>
          <Text style={styles.avatarText}>
            {senderName
              .split(' ')
              .map((w) => w[0])
              .join('')}
          </Text>
        </View>
        <Text style={styles.title}>{senderName}</Text>
        <Text style={styles.subtitle}>
          {NotificationTypeToMessage[riskType]} {senderName}
        </Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.acceptButton} onPress={handleAccept}>
          <Text style={styles.acceptButtonText}>Accept</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.rejectButton} onPress={handleReject}>
          <Text style={styles.rejectButtonText}>Reject</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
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
  resultContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 24,
  },
  checkCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#BAC84C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleText: {
    color: '#0E0E10',
    fontSize: 32,
    fontWeight: '600',
  },
  resultText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  resultBackButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#BAC84C',
  },
  backButtonText: {
    color: '#0E0E10',
    fontSize: 16,
    fontWeight: '500',
  },
});
