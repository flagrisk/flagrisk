import { NotificationType } from '~/lib/enums/NotificationType';

export interface Notification {
  id: number;
  sender_id: string;
  created_at: string;
  risk_type: NotificationType;
}
