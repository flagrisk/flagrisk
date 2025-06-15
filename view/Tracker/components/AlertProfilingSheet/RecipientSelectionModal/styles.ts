import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  bottomSheetBackground: {
    backgroundColor: '#1A1A1A',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  handleIndicator: {
    backgroundColor: '#A8A8A8',
    width: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recipientList: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    height: '100%',
  },
  recipientOptionContainer: {
    flexDirection: 'row',
    display: 'flex',
    width: '100%',
    marginBottom: 8,
  },
  recipientOption: {
    alignItems: 'center',
    flexDirection: 'row',
    display: 'flex',
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#2A2A2A',
  },
  selectedRecipientOption: {
    backgroundColor: '#3A3A3A',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  recipientName: {
    fontSize: 16,
    color: '#FFFFFF',
    flex: 1,
  },
});
