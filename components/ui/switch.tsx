import React from 'react';
import { TouchableOpacity, View, StyleSheet, Animated } from 'react-native';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export function Switch({ value, onValueChange }: SwitchProps) {
  const translateX = React.useRef(new Animated.Value(value ? 32 : 0)).current;

  React.useEffect(() => {
    Animated.spring(translateX, {
      toValue: value ? 32 : 0,
      useNativeDriver: true,
    }).start();
  }, [value]);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onValueChange(!value)}
      style={[styles.switch, { backgroundColor: value ? '#2B2B2B' : '#2B2B2B' }]}>
      <Animated.View
        style={[
          styles.thumb,
          {
            backgroundColor: value ? '#CDD84F' : '#8D8D8D',
            transform: [{ translateX }],
          },
        ]}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  switch: {
    width: 56,
    height: 24,
    borderRadius: 14,
    padding: 2,
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});
