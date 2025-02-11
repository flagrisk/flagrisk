import React, { useState } from 'react';
import { View, TextInput, Image, StyleSheet, TouchableOpacity } from 'react-native';

export const EmailSignUpFormFields: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.formContainer}>
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Name" placeholderTextColor="#757a86" />
        <Image
          source={{
            uri: 'https://dashboard.codeparrot.ai/api/image/Z6qSN_rycnbNR_nQ/prime-us.png',
          }}
          style={styles.icon}
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#757a86"
          keyboardType="email-address"
        />
        <Image
          source={{
            uri: 'https://dashboard.codeparrot.ai/api/image/Z6qSN_rycnbNR_nQ/ic-round.png',
          }}
          style={styles.icon}
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#757a86"
          secureTextEntry={!showPassword}
        />
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={styles.iconContainer}>
          <Image
            source={{
              uri: 'https://dashboard.codeparrot.ai/api/image/Z6qSN_rycnbNR_nQ/mdi-eye.png',
            }}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    width: '100%',
    flexDirection: 'column',
    gap: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#17191f',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#e1dfdf21',
    height: 48,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontFamily: 'Poppins',
    fontSize: 12,
    lineHeight: 21,
    padding: 0,
  },
  iconContainer: {
    padding: 4,
  },
  icon: {
    width: 20,
    height: 20,
  },
});
