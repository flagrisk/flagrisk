import { Tables } from '~/lib/database.types';
import { NetworkInvitationStatus } from '~/lib/enums/NetworkInvitationStatus';

export type NetworkType = Tables<'networks'>;

export type NetworkTypeWithAvatar = NetworkType & {
  avatar: string;
  peerId: string;
  peerName: string;
} & {
  status: NetworkInvitationStatus;
};
