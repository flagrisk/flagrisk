import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Notifications } from '~/view/Notifications/notifications';

const NotificationsScreen = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <Notifications />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
};

export default NotificationsScreen;
