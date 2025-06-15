import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image, Alert } from 'react-native';

import { NotificationDetailsSheet, NotificationDetailsSheetRef } from './NotificationDetailsSheet';
import { useNotifications } from './hooks/useNotifications';
import { styles } from './styles';
import { Notification } from './types';

import { NotificationType, NotificationTypeToMessage } from '~/lib/enums/NotificationType';
import { generateAvatarUrl } from '~/lib/utils/generateAvartar';

const getNotificationLabel = ({
  notification,
  senderName,
}: {
  notification: Notification;
  senderName: string;
}) => {
  if (notification.risk_type === NotificationType.RISK_FLAG) {
    return `${senderName} ${NotificationTypeToMessage[notification.risk_type as NotificationType]}`;
  }
  return NotificationTypeToMessage[notification.risk_type as NotificationType];
};

export const Notifications = () => {
  const router = useRouter();
  const detailsSheetRef = useRef<NotificationDetailsSheetRef>(null);
  const [selectedNotification, setSelectedNotification] = React.useState<Notification | null>(null);
  const [showEmpty, setShowEmpty] = useState(false);

  const { notifications } = useNotifications();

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
          <Text style={styles.emptySubtitle}>Network invitations and alerts will appear here</Text>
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
            <Text style={styles.settingsIconText}>🗑️</Text>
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
              <Image
                source={{ uri: generateAvatarUrl(notification.sender_id) }}
                style={styles.avatar}
              />
              <View style={styles.notificationTextContainer}>
                <Text style={styles.notificationText}>
                  {getNotificationLabel({
                    notification,
                    senderName: notification.sender_id,
                  })}{' '}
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
        <NotificationDetailsSheet
          onCall={() => {
            Alert.alert('Call', 'Coming soon');
          }}
          ref={detailsSheetRef}
          notification={selectedNotification}
        />
      )}
    </SafeAreaView>
  );
};
