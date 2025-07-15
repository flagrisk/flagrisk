import { useRouter } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

import { EnrichedNotification } from '../types';
import { NetworkInvitationContent } from './NetworkInvitationContent';
import { RiskFlagContent } from './RiskFlagContent';

import { Button } from '~/components/ui/button';
import { NotificationType } from '~/lib/enums/NotificationType';
import { Routes } from '~/lib/enums/Routes';

type NotificationContentProps = {
  notification: EnrichedNotification;
  onCall?: () => void;
  onBackToNotifications?: () => void;
};

const PanicSituationContent = (props: NotificationContentProps) => {
  const router = useRouter();

  // Extract coordinates from notification position
  const position = props.notification.position as { lat: number; lng: number } | null;
  const hasPositionData =
    position && typeof position.lat === 'number' && typeof position.lng === 'number';

  const onViewPosition = () => {
    if (hasPositionData) {
      // Navigate to tracker with coordinates
      router.navigate({
        pathname: Routes.TRACKER,
        params: {
          lat: position.lat.toString(),
          lng: position.lng.toString(),
        },
      });
    } else {
      console.log('No position data available');
    }
  };

  return (
    <View>
      <Text className="5 text-center text-white">
        Panic Situation declared from {props.notification.senderName}
      </Text>

      <Button
        className="w-full bg-primary"
        style={{ marginTop: 20 }}
        onPress={onViewPosition}
        disabled={!hasPositionData}>
        <Text className="text-white">
          {hasPositionData ? 'View position' : 'Position unavailable'}
        </Text>
      </Button>
    </View>
  );
};

const notificationContentMap = {
  [NotificationType.NETWORK_INVITATION]: (props: NotificationContentProps) => (
    <NetworkInvitationContent
      notification={props.notification}
      onBackToNotifications={props.onBackToNotifications}
    />
  ),
  [NotificationType.RISK_FLAG]: (props: NotificationContentProps) => (
    <RiskFlagContent notification={props.notification} onCall={props.onCall} />
  ),
  [NotificationType.PANIC_SITUATION]: (props: NotificationContentProps) => (
    <PanicSituationContent notification={props.notification} onCall={props.onCall} />
  ),
};

export const getNotificationContent = (props: NotificationContentProps) => {
  const ContentComponent =
    notificationContentMap[props.notification.notification_type as NotificationType];
  return ContentComponent ? <ContentComponent {...props} /> : null;
};
