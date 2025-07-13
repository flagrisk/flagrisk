import { useRouter } from 'expo-router';
import { ArrowLeft, Bell } from 'lucide-react-native';
import React, { useMemo, useRef } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';

import { NotificationDetailsSheet, NotificationDetailsSheetRef } from './NotificationDetailsSheet';
import { NotificationRow } from './NotificationRow';
import { useNotifications } from './hooks/useNotifications';
import { styles } from './styles';
import { Notification } from './types';
import { useNetwork } from '../Network/hooks/useNetwork';

import { useProfiles } from '~/lib/hooks/useProfiles';

export const Notifications = () => {
  const router = useRouter();
  const detailsSheetRef = useRef<NotificationDetailsSheetRef>(null);
  const [selectedNotification, setSelectedNotification] = React.useState<Notification | null>(null);

  const { contactsWithNames } = useNetwork();
  const { notifications } = useNotifications();
  const { profile } = useProfiles({
    userId: selectedNotification?.sender_id,
  });

  const enrichedSelectedNotification = useMemo(() => {
    if (!selectedNotification) return undefined;
    return {
      ...selectedNotification,
      senderName:
        contactsWithNames[selectedNotification?.sender_id] ||
        profile?.email ||
        profile?.phone ||
        '',
    };
  }, [selectedNotification]);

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
            <NotificationRow
              key={notification.id}
              notification={notification}
              handleNotificationPress={handleNotificationPress}
              contactsWithNames={contactsWithNames}
            />
          ))}
        </ScrollView>
      )}

      {enrichedSelectedNotification && (
        <NotificationDetailsSheet
          onCall={() => {
            Alert.alert('Call', 'Coming soon');
          }}
          ref={detailsSheetRef}
          notification={enrichedSelectedNotification}
        />
      )}
    </SafeAreaView>
  );
};
