export const NetworkInvitationStatus = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  REJECTED: 'REJECTED',
} as const;

export type NetworkInvitationStatus =
  (typeof NetworkInvitationStatus)[keyof typeof NetworkInvitationStatus];
