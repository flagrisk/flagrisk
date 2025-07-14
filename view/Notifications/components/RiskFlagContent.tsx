import { formatDistanceToNow } from 'date-fns';
import { LocationGeocodedAddress } from 'expo-location';
import { Phone } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LatLng } from 'react-native-maps';

import { EnrichedNotification } from '../types';

import {
  NotificationType,
  NotificationTypeColor,
  NotificationTypeToMessage,
} from '~/lib/enums/NotificationType';
import { getAddressLabel } from '~/lib/utils/getAddressLabel';
import { useAlertDetails } from '~/services/database/alertRepository/useAlertDetails';
import {
  SeverityType,
  SeverityTypeLabels,
} from '~/view/Tracker/components/AlertProfilingSheet/constants';
import { getAddressFromCoords } from '~/view/Tracker/utils/getAddressFromCoords';

type Props = {
  notification: EnrichedNotification;
  onCall?: () => void;
};

export const RiskFlagContent = ({ notification, onCall }: Props) => {
  const [addressName, setAddressName] = useState<LocationGeocodedAddress | null>(null);
  const senderName = notification.sender_id;
  const { alert } = useAlertDetails(notification.alert_id);
  const notificationType = notification.notification_type as NotificationType;
  const coordinates = alert?.coordinates as LatLng;

  useEffect(() => {
    const fetchAddressName = async () => {
      const addressName = await getAddressFromCoords(coordinates);
      setAddressName(addressName);
    };
    fetchAddressName();
  }, [alert?.coordinates]);

  return (
    <>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: NotificationTypeColor[notificationType] }]}>
          <Text style={styles.avatarText}>
            {senderName
              .split(' ')
              .map((w) => w[0])
              .join('')}
          </Text>
        </View>
        <Text style={styles.title}>{senderName}</Text>
        <Text style={styles.subtitle}>{NotificationTypeToMessage[notificationType]}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Severity</Text>
          <Text style={styles.infoValue}>
            {SeverityTypeLabels[alert?.severity as SeverityType]}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Flagged Point</Text>
          <Text style={styles.infoValue}>
            {alert?.coordinates?.latitude?.toFixed(5)}, {alert?.coordinates?.longitude?.toFixed(5)}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Flagged Location</Text>
          <Text style={styles.infoValue}>{getAddressLabel(addressName)}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Flagged Time</Text>
          <Text style={styles.infoValue}>{formatDistanceToNow(alert?.created_at)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.callButton} onPress={onCall}>
        <Phone size={20} color="#0E0E10" />
        <Text style={styles.callButtonText}>Call</Text>
      </TouchableOpacity>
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
});
