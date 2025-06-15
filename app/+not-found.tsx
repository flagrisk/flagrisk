import { Link, Stack } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

import { Routes } from '~/lib/enums/Routes';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View>
        <Text className={styles.title}>This screen doesn't exist.</Text>
        <Link href={Routes.TRACKER} className={styles.link}>
          <Text className={styles.linkText}>Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}

const styles = {
  title: `text-xl font-bold`,
  link: `mt-4 pt-4`,
  linkText: `text-base text-[#2e78b7]`,
};
