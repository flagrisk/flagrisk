import { Tables } from '~/lib/database.types';

export type Notification = Tables<'notifications'>;

export type EnrichedNotification = Notification & {
  senderName: string;
};
