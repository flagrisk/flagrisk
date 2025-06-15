import React from 'react';

import { Notification } from '../types';
import { NetworkInvitationContent } from './NetworkInvitationContent';
import { RiskFlagContent } from './RiskFlagContent';

import { NotificationType } from '~/lib/enums/NotificationType';

type NotificationContentProps = {
  notification: Notification;
  onAccept?: () => void;
  onReject?: () => void;
  onCall?: () => void;
  onBackToNotifications?: () => void;
};

const notificationContentMap = {
  [NotificationType.NETWORK_INVITATION]: (props: NotificationContentProps) => (
    <NetworkInvitationContent
      notification={props.notification}
      onAccept={props.onAccept}
      onReject={props.onReject}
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
