import { getCurrentPositionAsync } from 'expo-location';

import { NotificationType } from '~/lib/enums/NotificationType';
import { useUser } from '~/lib/hooks/useUser';
import { supabaseClient } from '~/lib/utils/supabaseClient';

export const useAlarm = () => {
  const { user } = useUser();

  const addAlarmNotification = async () => {
    const position = await getCurrentPositionAsync();
    const { error } = await supabaseClient.from('notifications').insert({
      // @ts-ignore bad typing from supabase
      sender_id: user?.id,
      target_id: user?.id,
      position: {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      },
      notification_type: NotificationType.PANIC_SITUATION,
    });

    if (error) {
      console.error({ error });
    }
  };

  return { addAlarmNotification };
};
