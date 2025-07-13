import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell } from 'lucide-react-native';
import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image, Alert } from 'react-native';

import { NotificationDetailsSheet, NotificationDetailsSheetRef } from './NotificationDetailsSheet';
import { useNotifications } from './hooks/useNotifications';
import { styles } from './styles';
import { Notification } from './types';
import { useNetwork } from '../Network/hooks/useNetwork';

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
  return `${NotificationTypeToMessage[notification.risk_type as NotificationType]} ${senderName}`;
};

export const Notifications = () => {
  const router = useRouter();
  const detailsSheetRef = useRef<NotificationDetailsSheetRef>(null);
  const [selectedNotification, setSelectedNotification] = React.useState<Notification | null>(null);
  const { contactsWithNames } = useNetwork();
  console.log('contactsWithNames', contactsWithNames);

  const { notifications } = useNotifications();
  console.log('notifications', notifications);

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
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <View style={styles.titleBarRight} />
      </View>

      {notifications.length === 0 ? (
        renderEmptyState()
      ) : (
        <ScrollView contentContainerStyle={styles.body}>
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
                    senderName: contactsWithNames[notification.sender_id],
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
