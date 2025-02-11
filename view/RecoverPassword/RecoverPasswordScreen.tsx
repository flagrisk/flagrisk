import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';

import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Text } from '~/components/ui/text';

interface RecoverPasswordScreenProps {
  style?: object;
  onSubmit?: (password: string, confirmPassword: string) => void;
}

export const RecoverPasswordScreen: React.FC<RecoverPasswordScreenProps> = ({
  style,
  onSubmit = () => {},
}) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = () => {
    onSubmit(password, confirmPassword);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.statusBar}>
        <Text style={styles.time}>9:41</Text>
        <View style={styles.statusIcons}>
          <Image
            source={{
              uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/mobile-s-7.png',
            }}
            style={styles.statusIcon}
          />
          <Image
            source={{
              uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/wifi-7.png',
            }}
            style={styles.statusIcon}
          />
          <Image
            source={{
              uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/battery-7.png',
            }}
            style={styles.statusIcon}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.backButton}>
        <Image
          source={{
            uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/iconly-l-4.png',
          }}
          style={styles.backIcon}
        />
      </TouchableOpacity>

      <View style={styles.contentContainer}>
        <Text style={styles.title}>Create Password</Text>
        <Text style={styles.subtitle}>Create your new password to login</Text>

        <View style={styles.inputsContainer}>
          <View style={styles.inputWrapper}>
            <Input
              style={styles.input}
              placeholder="Password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity style={styles.eyeIcon} onPress={() => setShowPassword(!showPassword)}>
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/mdi-eye-6.png',
                }}
                style={styles.icon}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.inputWrapper}>
            <Input
              style={styles.input}
              placeholder="Confirm Password"
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
              <Image
                source={{
                  uri: 'https://dashboard.codeparrot.ai/api/image/Z6qYwPrycnbNR_nY/mdi-eye-7.png',
                }}
                style={styles.icon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Button style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Create Password</Text>
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e10',
    minWidth: 375,
    padding: 24,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 44,
    paddingHorizontal: 10,
    backgroundColor: '#ffffff',
  },
  time: {
    fontSize: 16,
    fontFamily: 'Inter',
    fontWeight: '500',
    color: '#ffffff',
  },
  statusIcons: {
    flexDirection: 'row',
  },
  statusIcon: {
    width: 20,
    height: 20,
    marginLeft: 5,
  },
  backButton: {
    marginTop: 10,
    width: 24,
    height: 24,
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  contentContainer: {
    marginTop: 48,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins',
    fontWeight: '500',
    color: '#ffffff',
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins',
    color: '#a6a6a6',
    lineHeight: 21,
    marginTop: 8,
  },
  inputsContainer: {
    marginTop: 32,
    gap: 16,
  },
  inputWrapper: {
    position: 'relative',
  },
  input: {
    height: 48,
    backgroundColor: '#17191f',
    borderRadius: 8,
    paddingHorizontal: 20,
    color: '#ffffff',
    fontSize: 12,
    fontFamily: 'Poppins',
  },
  eyeIcon: {
    position: 'absolute',
    right: 20,
    top: 14,
  },
  icon: {
    width: 20,
    height: 20,
  },
  button: {
    marginTop: 'auto',
    height: 56,
    backgroundColor: '#bac848',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#0e0e10',
    fontSize: 16,
    fontFamily: 'Poppins',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
});
