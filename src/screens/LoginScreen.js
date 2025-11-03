import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import axios from 'axios';
import BASE_URL, { apilogo } from '../utils/env'; // ✅ logo & base URL from env

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Validation', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    try {
      const unique_id = 'R78a45ja2r27a09j0a';
      const response = await axios.post(`${BASE_URL}user/login`, {
        email,
        password,
        unique_id,
      });
      if (response.data) {
        Alert.alert('Success', 'Login successful');
        navigation.navigate('Home');
      } else {
        Alert.alert('Error', response.data.message || 'Invalid credentials');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!forgotEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail)) {
      Alert.alert('Validation', 'Please enter a valid email');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${BASE_URL}password-reset`, {
        email: forgotEmail,
      });

      if (response.status === 200 && response.data.success) {
        Alert.alert('Success', 'Reset link sent to your email', [
          { text: 'OK', onPress: () => setShowForgot(false) },
        ]);
      } else {
        Alert.alert('Error', response.data.message || 'Email not found');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Blue Header Section */}
      <View style={styles.header}>
        <Image source={apilogo} style={styles.logo} />
        
      </View>

      {/* White Card Section */}
      <View style={styles.card}>
        {!showForgot ? (
          <>
            <Text style={styles.title}>Welcome</Text>

            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              placeholderTextColor="#777"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholderTextColor="#777"
            />

            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Login</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowForgot(true)}>
              <Text style={styles.link}>Forgot Password?</Text>
            </TouchableOpacity>

            <View style={styles.registerContainer}>
              <Text>Don't have an account?</Text>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Info', 'Register screen not implemented')
                }>
                <Text style={styles.registerLink}> Register here...</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.title}>Forgot Password</Text>
            <Text style={styles.desc}>
              Enter your email to receive reset instructions.
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Email"
              value={forgotEmail}
              onChangeText={setForgotEmail}
              placeholderTextColor="#777"
            />

            <TouchableOpacity
              style={styles.button}
              onPress={handleForgotPassword}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Request</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowForgot(false)}>
              <Text style={styles.link}>Go Back to Login</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#3c8dbc',
    alignItems: 'center',
    justifyContent: 'center',
    height: '35%',
    borderBottomLeftRadius: 80,
    borderBottomRightRadius: 80,
  },
  logo: {
    width: 150,
    height: 70,
    resizeMode: 'contain',
  },
  testTag: {
    color: '#f87171',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: -50,
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 15,
    color: '#111',
  },
  input: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#f9fafb',
  },
  button: {
    backgroundColor: '#3c8dbc',
    width: '100%',
    height: 45,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  link: {
    color: '#3c8dbc',
    fontSize: 14,
    marginTop: 10,
  },
  registerContainer: {
    flexDirection: 'row',
    marginTop: 15,
  },
  registerLink: {
    color: '#3c8dbc',
  },
  desc: {
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
    marginBottom: 15,
  },
});
