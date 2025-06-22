import { View, Text, Image, StyleSheet } from 'react-native';

interface AvatarProps {
  size?: number;
  source?: { uri: string | null | undefined };
  fallback?: string;
}

export function Avatar({ size = 40, source, fallback }: AvatarProps) {
  const styles = StyleSheet.create({
    container: {
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: '#e2e8f0',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    image: {
      width: size,
      height: size,
    },
    fallback: {
      fontSize: size * 0.4,
      fontWeight: '600',
      color: '#64748b',
      textTransform: 'uppercase',
    },
  });

  if (source?.uri && source.uri !== null) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: source.uri }} style={styles.image} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.fallback}>{fallback}</Text>
    </View>
  );
}
