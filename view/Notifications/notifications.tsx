import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

import { NotificationDetailsSheet, NotificationDetailsSheetRef } from './NotificationDetailsSheet';

const notifications = [
  {
    id: 1,
    name: 'Mary Joe',
    message: 'flagged a Risk situation',
    time: '5min',
    color: '#FF54C1',
  },
  {
    id: 2,
    name: 'Christoph John',
    message: 'Invitation from',
    time: '5min',
    color: '#54FF8D',
  },
  {
    id: 3,
    name: 'Mary Joe',
    message: 'flagged a Risk situation',
    time: '5min',
    color: '#FF5454',
  },
];

export const Notifications = () => {
  const router = useRouter();
  const detailsSheetRef = useRef<NotificationDetailsSheetRef>(null);
  const [selectedNotification, setSelectedNotification] = React.useState<
    (typeof notifications)[0] | null
  >(null);

  const handleNotificationPress = (notification: (typeof notifications)[0]) => {
    setSelectedNotification(notification);
    detailsSheetRef.current?.expand();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Title Bar */}
      <View style={styles.titleBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {/* Section Header */}
        <Text style={styles.sectionHeader}>Today</Text>
        {/* Notification Rows */}
        {notifications.map((n) => (
          <TouchableOpacity
            key={n.id}
            style={styles.notificationRow}
            onPress={() => handleNotificationPress(n)}>
            <View style={[styles.avatar, { backgroundColor: n.color }]}>
              <Text style={styles.avatarText}>
                {n.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')}
              </Text>
            </View>
            <View style={styles.notificationTextContainer}>
              <Text style={styles.notificationText}>
                <Text style={styles.bold}>{n.name} </Text>
                {n.message} <Text style={styles.time}>{n.time}</Text>
              </Text>
            </View>
            <TouchableOpacity style={styles.menuButton}>
              <Text style={styles.menuDots}>⋮</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {selectedNotification && (
        <NotificationDetailsSheet ref={detailsSheetRef} notification={selectedNotification} />
      )}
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
});
