import { formatDistanceToNow } from 'date-fns';
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

import { styles } from './styles';
import { Notification } from './types';

import { NotificationType, NotificationTypeToMessage } from '~/lib/enums/NotificationType';
import { useProfiles } from '~/lib/hooks/useProfiles';
import { generateAvatarUrl } from '~/lib/utils/generateAvartar';

const getNotificationLabel = ({
  notification,
  senderName = 'Unknown',
}: {
  notification: Notification;
  senderName: string;
}) => {
  if (notification.notification_type === NotificationType.RISK_FLAG) {
    return `${senderName} ${NotificationTypeToMessage[notification.notification_type as NotificationType]}`;
  }
  if (notification.notification_type === NotificationType.PANIC_SITUATION) {
    return `${NotificationTypeToMessage[notification.notification_type as NotificationType]} from ${senderName}`;
  }
  return `${NotificationTypeToMessage[notification.notification_type as NotificationType]} ${senderName}`;
};

export const NotificationRow = ({
  notification,
  handleNotificationPress,
  contactsWithNames,
}: {
  notification: Notification;
  handleNotificationPress: (notification: Notification) => void;
  contactsWithNames: Record<string, string>;
}) => {
  const { profile } = useProfiles({
    userId: notification.sender_id,
  });
  return (
    <TouchableOpacity
      key={notification.id}
      style={styles.notificationRow}
      onPress={() => handleNotificationPress(notification)}>
      <Image source={{ uri: generateAvatarUrl(notification.sender_id) }} style={styles.avatar} />
      <View style={styles.notificationTextContainer}>
        <Text style={styles.notificationText}>
          {getNotificationLabel({
            notification,
            senderName:
              contactsWithNames[notification.sender_id] || profile?.email || profile?.phone || '',
          })}{' '}
          <Text style={styles.time}>{formatDistanceToNow(notification.created_at)}</Text>
        </Text>
      </View>
      <TouchableOpacity style={styles.menuButton}>
        <Text style={styles.menuDots}>⋮</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
