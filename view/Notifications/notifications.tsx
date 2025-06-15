import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

import { NotificationDetailsSheet, NotificationDetailsSheetRef } from './NotificationDetailsSheet';
import { styles } from './styles';
import { Notification } from './types';

import {
  NotificationType,
  NotificationTypeColor,
  NotificationTypeToMessage,
} from '~/lib/enums/NotificationType';

export const notifications: Notification[] = [
  {
    id: '1',
    sender_id: '1',
    created_at: '2025-06-15T12:00:00Z',
    risk_type: NotificationType.RISK_FLAG,
  },
  {
    id: '2',
    sender_id: '2',
    created_at: '2021-01-01',
    risk_type: NotificationType.NETWORK_INVITATION,
  },
  {
    id: '3',
    sender_id: '3',
    created_at: '2021-01-01',
    risk_type: NotificationType.RISK_FLAG,
  },
];

export const Notifications = () => {
  const router = useRouter();
  const detailsSheetRef = useRef<NotificationDetailsSheetRef>(null);
  const [selectedNotification, setSelectedNotification] = React.useState<Notification | null>(null);
  const [showEmpty, setShowEmpty] = useState(false);

  const handleNotificationPress = (notification: Notification) => {
    setSelectedNotification(notification);
    detailsSheetRef.current?.expand();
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
          {notifications.map((notification) => (
            <TouchableOpacity
              key={notification.id}
              style={styles.notificationRow}
              onPress={() => handleNotificationPress(notification)}>
              <View
                style={[
                  styles.avatar,
                  {
                    backgroundColor:
                      NotificationTypeColor[notification.risk_type as NotificationType],
                  },
                ]}>
                <Text style={styles.avatarText}>
                  {notification.sender_id
                    .split(' ')
                    .map((w) => w[0])
                    .join('')}
                </Text>
              </View>
              <View style={styles.notificationTextContainer}>
                <Text style={styles.notificationText}>
                  <Text style={styles.bold}>{notification.sender_id} </Text>
                  {NotificationTypeToMessage[notification.risk_type as NotificationType]}{' '}
                  <Text style={styles.time}>{formatDistanceToNow(notification.created_at)}</Text>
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
        <NotificationDetailsSheet ref={detailsSheetRef} notification={selectedNotification} />
      )}
    </SafeAreaView>
  );
};
