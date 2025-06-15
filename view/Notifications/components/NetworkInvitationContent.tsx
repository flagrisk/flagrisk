import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { Notification } from '../types';

import { NetworkInvitationStatus } from '~/lib/enums/NetworkInvitationStatus';
import {
  NotificationType,
  NotificationTypeColor,
  NotificationTypeToMessage,
} from '~/lib/enums/NotificationType';
import { useUpdateNetworkStatus } from '~/services/database/networkRepository/useUpdateNetworkStatus';

type Props = {
  notification: Notification;
  onAccept?: () => void;
  onReject?: () => void;
  onBackToNotifications?: () => void;
};

export const NetworkInvitationContent = ({
  notification,
  onAccept,
  onReject,
  onBackToNotifications,
}: Props) => {
  const { mutate: updateNetworkStatus } = useUpdateNetworkStatus();
  const [invitationState, setInvitationState] = React.useState<NetworkInvitationStatus>(
    NetworkInvitationStatus.PENDING
  );

  const riskType = notification.risk_type as NotificationType;

  const handleAccept = () => {
    updateNetworkStatus(
      { senderId: notification.sender_id, status: NetworkInvitationStatus.ACCEPTED },
      {
        onSuccess: () => {
          setInvitationState(NetworkInvitationStatus.ACCEPTED);
          onAccept?.();
        },
      }
    );
  };

  const handleReject = () => {
    updateNetworkStatus(
      { senderId: notification.sender_id, status: NetworkInvitationStatus.REJECTED },
      {
        onSuccess: () => {
          setInvitationState(NetworkInvitationStatus.REJECTED);
          onReject?.();
        },
      }
    );
  };

  const senderName = notification.sender_id;

  if (invitationState && invitationState !== NetworkInvitationStatus.PENDING) {
    return (
      <View style={styles.resultContainer}>
        <View style={styles.checkCircle}>
          <Text style={styles.checkCircleText}>✓</Text>
        </View>
        <Text style={styles.resultText}>
          {invitationState === NetworkInvitationStatus.ACCEPTED
            ? `You are now part of ${senderName}'s network`
            : 'You have declined this invite'}
        </Text>
        <TouchableOpacity style={styles.resultBackButton} onPress={onBackToNotifications}>
          <Text style={styles.backButtonText}>
            {invitationState === NetworkInvitationStatus.ACCEPTED
              ? 'Back to Notifications'
              : 'Back to Networks'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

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
