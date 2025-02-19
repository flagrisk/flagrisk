import { Switch } from 'components/ui/switch';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MuteNotificationProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export const MuteNotification: React.FC<MuteNotificationProps> = ({ value, onValueChange }) => {
  return (
    <View style={styles.settingItem}>
      <Text style={styles.settingText}>Mute Notifications</Text>
      <Switch value={value} onValueChange={onValueChange} showLabels />
    </View>
  );
};

const styles = StyleSheet.create({
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  settingText: {
    color: 'white',
    fontSize: 16,
  },
});
