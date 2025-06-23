import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: '#0e0e10',
    width: '100%',
    padding: 30,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#a6a6a6',
    marginBottom: 24,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  tab: {
    paddingHorizontal: 14,
    height: 33,
    justifyContent: 'center',
  },
  activeTab: {
    borderBottomWidth: 0.89,
    borderBottomColor: '#bac848',
  },
  tabText: {
    fontSize: 14,
    color: '#666c6c',
  },
  activeTabText: {
    color: '#a7a7a7',
  },
  inputContainer: {
    gap: 16,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#464646',
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 48,
    gap: 7,
  },
  countryCodeText: {
    color: '#464646',
    fontSize: 14,
  },
  dropdown: {
    width: 12,
    height: 6.86,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: '#17191f',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 48,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 40,
    backgroundColor: '#17191F',
  },
  input: {
    backgroundColor: '#17191F',
    borderRadius: 8,
    height: 48,
    paddingHorizontal: 16,
    color: '#757A86',
    fontSize: 12,
    width: '100%',
  },
  phoneIcon: {
    width: 20,
    height: 20,
  },

  icon: {
    width: 20,
    height: 20,
  },
  forgotPassword: {
    color: '#bac848',
    fontSize: 12,
    alignSelf: 'flex-end',
  },
  loginButton: {
    backgroundColor: '#bac848',
    borderRadius: 8,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  loginButtonText: {
    color: '#0e0e10',
    fontSize: 16,
    fontWeight: '500',
  },
  createAccount: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
    color: '#a6a6a6',
  },
  createAccountLink: {
    fontFamily: 'Poppins',
    color: '#bac848',
  },
  footer: {
    gap: 20,
  },
  error: {
    color: 'red',
    fontSize: 12,
    textAlign: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  emailInputContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  iconContainer: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
});
