// @ts-ignore that is Supabase import for deno
import { createClient } from 'npm:@supabase/supabase-js@2';

type NotificationType = 'NETWORK_INVITATION' | 'RISK_FLAG' | 'PANIC_BUTTON';

type Notification = {
  alert_id: string | null;
  created_at: string;
  id: string;
  sender_id: string;
  target_id: string;
  notification_type: NotificationType;
};

type WebhookPayload = {
  type: 'INSERT' | 'UPDATE';
  table: string;
  record: Notification;
  schema: 'public';
  old_record: null | Notification;
};

const supabaseUrl = Deno.env.get('EXPO_PUBLIC_SUPABASE_URL');
const supabaseApiKey = Deno.env.get('EXPO_SUPABASE_API_KEY');
const expoAccessToken = Deno.env.get('EXPO_ACCESS_TOKEN');

const sendNotificationToUsers = async ({
  content,
  tokens,
  notificationId,
}: {
  content: string;
  tokens: string[];
  notificationId: string;
}) => {
  await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${expoAccessToken}`,
    },
    body: JSON.stringify({
      to: tokens,
      sound: 'default',
      body: content,
      data: { notificationId },
    }),
  });
};

const supabase = createClient(supabaseUrl, supabaseApiKey);

const notificationTypeToContent = {
  NETWORK_INVITATION: 'New network invitation',
  RISK_FLAG: 'New risk flag',
  PANIC_BUTTON: 'New panic alert',
} as const;

Deno.serve(async (req) => {
  const payload: WebhookPayload = await req.json();
  const { data } = await supabase
    .from('user_push_notif_token')
    .select('expo_token')
    .eq('user_id', payload.record.target_id)
    .single();

  if (!data?.expo_token) {
    return new Response(JSON.stringify({ message: 'No token found' }), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const notificationType = payload.record.notification_type;

  await sendNotificationToUsers({
    content: notificationTypeToContent[notificationType],
    tokens: [data?.expo_token],
    notificationId: payload.record.id,
  });

  return new Response(JSON.stringify({ message: 'Sent' }), {
    headers: { 'Content-Type': 'application/json' },
  });
});
