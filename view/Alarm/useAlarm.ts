import { getCurrentPositionAsync } from 'expo-location';

import { supabaseClient } from '~/lib/utils/supabaseClient';

export const useAlarm = () => {
  const addAlarmNotification = async () => {
    const position = await getCurrentPositionAsync();
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;

    const { error } = await supabaseClient.rpc('add_panic_notification', {
      lat,
      lng,
    });

    if (error) {
      console.error({ error });
    }
  };

  return { addAlarmNotification };
};
