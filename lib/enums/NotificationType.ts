export const NotificationType = {
  RISK_FLAG: 'RISK_FLAG',
  NETWORK_INVITATION: 'NETWORK_INVITATION',
  PANIC_SITUATION: 'PANIC_SITUATION',
} as const;

export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];

export const NotificationTypeLabel = {
  [NotificationType.RISK_FLAG]: 'Risk Flag',
  [NotificationType.NETWORK_INVITATION]: 'Network Invitation',
} as const;

export const NotificationTypeColor = {
  [NotificationType.RISK_FLAG]: '#FF54C1',
  [NotificationType.NETWORK_INVITATION]: '#54FF8D',
} as const;

export const NotificationTypeToMessage = {
  [NotificationType.RISK_FLAG]: 'flagged a Risk situation',
  [NotificationType.NETWORK_INVITATION]: 'Invitation from',
  [NotificationType.PANIC_SITUATION]: 'Panic situation',
} as const;
