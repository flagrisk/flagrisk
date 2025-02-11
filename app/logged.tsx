import { Text, View, StyleSheet } from 'react-native';

export default function Logged() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>You are signed in!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
  },
});
