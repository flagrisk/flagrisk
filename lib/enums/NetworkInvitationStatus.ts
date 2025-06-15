export const NetworkInvitationStatus = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED',
} as const;

export type NetworkInvitationStatus =
  (typeof NetworkInvitationStatus)[keyof typeof NetworkInvitationStatus];

export const NetworkInvitationStatusToMessage = {
  [NetworkInvitationStatus.PENDING]: 'Waiting for response',
  [NetworkInvitationStatus.ACCEPTED]: 'Connected',
  [NetworkInvitationStatus.REJECTED]: 'Rejected',
} as const;

export const NetworkInvitationStatusToLabel = {
  [NetworkInvitationStatus.PENDING]: 'Pending',
  [NetworkInvitationStatus.ACCEPTED]: 'Accepted',
  [NetworkInvitationStatus.REJECTED]: 'Rejected',
} as const;
