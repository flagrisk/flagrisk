import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E0E10',
  },
  titleBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 59,
  },
  backButton: {
    padding: 8,
  },
  title: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
  },
  settingsButton: {
    padding: 8,
  },
  settingsIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#BAC84C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIconText: {
    fontSize: 12,
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  sectionHeader: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#222',
    fontWeight: '700',
    fontSize: 16,
  },
  notificationTextContainer: {
    flex: 1,
  },
  notificationText: {
    color: '#FFF',
    fontSize: 15,
  },
  bold: {
    fontWeight: '700',
    color: '#FFF',
  },
  time: {
    color: '#A3A3A3',
    fontSize: 13,
  },
  menuButton: {
    padding: 8,
  },
  menuDots: {
    color: '#CCC',
    fontSize: 18,
  },
  resultContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0E0E10',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  checkCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#BAC84C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  checkCircleText: {
    color: '#0E0E10',
    fontSize: 60,
    fontWeight: 'bold',
  },
  resultText: {
    color: '#E0E0E0',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  resultBackButton: {
    borderWidth: 1.5,
    borderColor: '#BAC84C',
    borderRadius: 19,
    paddingVertical: 9,
    paddingHorizontal: 25.5,
  },
  backButtonText: {
    color: '#BAC84C',
    fontSize: 16,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 50,
  },
  bellContainer: {
    marginBottom: 24,
  },
  emptyTextContainer: {
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#A3A3A3',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#A3A3A3',
    fontSize: 16,
    textAlign: 'center',
  },
  titleBarRight: {
    width: 24,
  },
});
