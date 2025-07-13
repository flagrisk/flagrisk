import React from 'react';

import { EnrichedNotification } from '../types';
import { NetworkInvitationContent } from './NetworkInvitationContent';
import { RiskFlagContent } from './RiskFlagContent';

import { NotificationType } from '~/lib/enums/NotificationType';

type NotificationContentProps = {
  notification: EnrichedNotification;
  onCall?: () => void;
  onBackToNotifications?: () => void;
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
};

export const getNotificationContent = (props: NotificationContentProps) => {
  const ContentComponent = notificationContentMap[props.notification.risk_type as NotificationType];
  return ContentComponent ? <ContentComponent {...props} /> : null;
};
