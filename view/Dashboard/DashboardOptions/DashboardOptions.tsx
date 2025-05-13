import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import SvgUri from 'react-native-svg-uri';

const trackerStyle = {
  width: 50,
  height: 50,
  fill: '#00000075',
};

export const DashboardOptions = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.columnsContainer}>
        {/* Left Column */}
        <View style={styles.column}>
          <TouchableOpacity
            style={[styles.card, styles.trackerCard]}
            onPress={() => router.navigate('tracker' as never)}>
            <SvgUri source={require('assets/tracker.svg')} {...trackerStyle} />
            <Text style={styles.cardText}>Tracker</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.card, styles.inboxCard]}
            onPress={() => router.navigate('/notifications' as never)}>
            <SvgUri source={require('assets/inbox.svg')} {...trackerStyle} />
            <Text style={styles.cardText}>Inbox</Text>
          </TouchableOpacity>
        </View>

        {/* Right Column */}
        <View style={styles.column}>
          <TouchableOpacity
            style={[styles.card, styles.alarmCard]}
            onPress={() => router.navigate('tracker?showAlertProfiling=true' as never)}>
            <SvgUri source={require('assets/alarm.svg')} {...trackerStyle} />
            <Text style={styles.cardText}>Alarm</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.card, styles.networkCard]}
            onPress={() => router.navigate('/network' as never)}>
            <SvgUri source={require('assets/network.svg')} {...trackerStyle} />
            <Text style={styles.cardText}>Network</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.card, styles.subscriptionCard]}
            onPress={() => router.navigate('Subscription' as never)}>
            <SvgUri source={require('assets/subscription.svg')} {...trackerStyle} />
            <Text style={styles.cardText}>Subscription</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  columnsContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: 16,
  },
  column: {
    flex: 1,
    gap: 16,
  },
  card: {
    flex: 1,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  cardText: {
    fontSize: 16,
    color: '#0E0E10',
    fontWeight: '500',
  },
  trackerCard: {
    backgroundColor: '#3CABA7',
    flex: 1,
  },
  inboxCard: {
    backgroundColor: '#B4D04A',
    flex: 1,
  },
  alarmCard: {
    backgroundColor: '#F4B860',
    flex: 1,
  },
  networkCard: {
    backgroundColor: '#BDE0DB',
    flex: 1,
  },
  subscriptionCard: {
    backgroundColor: '#7B68EE',
    flex: 1,
  },
  alertProfilingCard: {
    backgroundColor: '#FF6B6B',
    flex: 1,
  },
  notificationsCard: {
    backgroundColor: '#BAC84C',
    flex: 1,
  },
});
