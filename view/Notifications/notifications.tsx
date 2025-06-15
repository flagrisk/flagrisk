import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

import { NotificationDetailsSheet, NotificationDetailsSheetRef } from './NotificationDetailsSheet';
import { Notification } from './types';

import { NetworkInvitationStatus } from '~/lib/enums/NetworkInvitationStatus';
import {
  NotificationType,
  NotificationTypeColor,
  NotificationTypeToMessage,
} from '~/lib/enums/NotificationType';

export const notifications: Notification[] = [
  {
    id: 1,
    sender_id: '1',
    created_at: '2025-06-15T12:00:00Z',
    risk_type: NotificationType.RISK_FLAG,
  },
  {
    id: 2,
    sender_id: '2',
    created_at: '2021-01-01',
    risk_type: NotificationType.NETWORK_INVITATION,
  },
  {
    id: 3,
    sender_id: '3',
    created_at: '2021-01-01',
    risk_type: NotificationType.RISK_FLAG,
  },
];

export const Notifications = () => {
  const router = useRouter();
  const detailsSheetRef = useRef<NotificationDetailsSheetRef>(null);
  const [selectedNotification, setSelectedNotification] = React.useState<Notification | null>(null);
  const [invitationState, setInvitationState] = useState<NetworkInvitationStatus>('PENDING');
  const [showEmpty, setShowEmpty] = useState(false);

  const selectedNotificationSenderName = selectedNotification?.sender_id;

  const handleNotificationPress = (notification: Notification) => {
    setSelectedNotification(notification);
    setInvitationState('PENDING');
    detailsSheetRef.current?.expand();
  };

  const handleAcceptInvitation = () => {
    setInvitationState('ACCEPTED');
    // TODO: Implement network invitation acceptance
    console.log('Accepting invitation from:', selectedNotificationSenderName);
  };

  const handleRejectInvitation = () => {
    setInvitationState('REJECTED');
    // TODO: Implement network invitation rejection
    console.log('Rejecting invitation from:', selectedNotificationSenderName);
  };

  const handleBackToNotifications = () => {
    setInvitationState('PENDING');
    detailsSheetRef.current?.collapse();
  };

  const renderInvitationResult = () => {
    if (invitationState === 'PENDING') return null;

    return (
      <View style={styles.resultContainer}>
        <View style={styles.checkCircle}>
          <Text style={styles.checkCircleText}>✓</Text>
        </View>
        <Text style={styles.resultText}>
          {invitationState === 'ACCEPTED'
            ? `You are now part of ${selectedNotificationSenderName}`
            : 'You have declined this invite'}
        </Text>
        <TouchableOpacity style={styles.resultBackButton} onPress={handleBackToNotifications}>
          <Text style={styles.backButtonText}>
            {invitationState === 'ACCEPTED' ? 'Back to Notifications' : 'Back to Networks'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderEmptyState = () => {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.bellContainer}>
          <Bell size={66} color="#A3A3A3" />
        </View>
        <View style={styles.emptyTextContainer}>
          <Text style={styles.emptyTitle}>No activity</Text>
          <Text style={styles.emptySubtitle}>Likes, comments and replies will appear here</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Title Bar */}
      <View style={styles.titleBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <TouchableOpacity onPress={() => setShowEmpty(!showEmpty)} style={styles.settingsButton}>
          <View style={styles.settingsIcon}>
            <Text style={styles.settingsIconText}>⚙️</Text>
          </View>
        </TouchableOpacity>
      </View>

      {showEmpty ? (
        renderEmptyState()
      ) : (
        <ScrollView contentContainerStyle={styles.body}>
          {/* Section Header */}
          <Text style={styles.sectionHeader}>Today</Text>
          {/* Notification Rows */}
          {notifications.map((n) => (
            <TouchableOpacity
              key={n.id}
              style={styles.notificationRow}
              onPress={() => handleNotificationPress(n)}>
              <View
                style={[styles.avatar, { backgroundColor: NotificationTypeColor[n.risk_type] }]}>
                <Text style={styles.avatarText}>
                  {n.sender_id
                    .split(' ')
                    .map((w) => w[0])
                    .join('')}
                </Text>
              </View>
              <View style={styles.notificationTextContainer}>
                <Text style={styles.notificationText}>
                  <Text style={styles.bold}>{n.sender_id} </Text>
                  {NotificationTypeToMessage[n.risk_type]}{' '}
                  <Text style={styles.time}>{formatDistanceToNow(n.created_at)}</Text>
                </Text>
              </View>
              <TouchableOpacity style={styles.menuButton}>
                <Text style={styles.menuDots}>⋮</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {selectedNotification && (
        <NotificationDetailsSheet
          ref={detailsSheetRef}
          notification={selectedNotification}
          onAccept={handleAcceptInvitation}
          onReject={handleRejectInvitation}
        />
      )}

      {renderInvitationResult()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 59,
  },
  backButton: {
    padding: 8,
  },
  title: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  settingsButton: {
    padding: 8,
  },
  settingsIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#BAC84C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIconText: {
    fontSize: 12,
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  sectionHeader: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#222',
    fontWeight: '700',
    fontSize: 16,
  },
  notificationTextContainer: {
    flex: 1,
  },
  notificationText: {
    color: '#FFF',
    fontSize: 15,
  },
  bold: {
    fontWeight: '700',
    color: '#FFF',
  },
  time: {
    color: '#A3A3A3',
    fontSize: 13,
  },
  menuButton: {
    padding: 8,
  },
  menuDots: {
    color: '#CCC',
    fontSize: 18,
  },
  resultContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0E0E10',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  checkCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#BAC84C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  checkCircleText: {
    color: '#0E0E10',
    fontSize: 60,
    fontWeight: 'bold',
  },
  resultText: {
    color: '#E0E0E0',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  resultBackButton: {
    borderWidth: 1.5,
    borderColor: '#BAC84C',
    borderRadius: 19,
    paddingVertical: 9,
    paddingHorizontal: 25.5,
  },
  backButtonText: {
    color: '#BAC84C',
    fontSize: 16,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 50,
  },
  bellContainer: {
    marginBottom: 24,
  },
  emptyTextContainer: {
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#A3A3A3',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#A3A3A3',
    fontSize: 16,
    textAlign: 'center',
  },
});
