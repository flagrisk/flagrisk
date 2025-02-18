import { Ionicons } from '@expo/vector-icons';
import * as React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  showLabels?: boolean;
}

export function Switch({ value, onValueChange, leftIcon, rightIcon, showLabels }: SwitchProps) {
  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      style={[styles.switch, value ? styles.switchActive : styles.switchInactive]}>
      <View style={[styles.ball, value ? styles.ballActive : styles.ballInactive]}>
        <View style={styles.iconContainer}>{value ? rightIcon : leftIcon}</View>
      </View>
      {showLabels && (
        <Text style={[styles.label, value ? styles.labelRight : styles.labelLeft]}>
          {value ? 'ON' : 'OFF'}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  switch: {
    width: 56,
    height: 24,
    borderRadius: 14,
    padding: 2,
    justifyContent: 'center',
    backgroundColor: '#2B2B2B',
  },
  switchActive: {
    backgroundColor: '#2B2B2B',
  },
  switchInactive: {
    backgroundColor: '#2B2B2B',
  },
  ball: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#8D8D8D',
    position: 'absolute',
  },
  ballActive: {
    backgroundColor: '#CDD84F',
    right: 2,
  },
  ballInactive: {
    backgroundColor: '#8D8D8D',
    left: 2,
  },
  iconContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    color: 'white',
    fontSize: 10,
    fontWeight: '500',
    position: 'absolute',
  },
  labelRight: {
    left: 6,
  },
  labelLeft: {
    right: 6,
  },
});
