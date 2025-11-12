// src/screens/Login.js
import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert, StyleSheet } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function Login({ navigation }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handle = async () => {
    if (!email || !password) {
      Alert.alert('Validation', 'Email and password are required.');
      return;
    }
    try {
      await signIn({ email, password });
      // onAuthStateChange in context will update user and screen will switch
    } catch (err) {
      console.warn('login error', err);
      Alert.alert('Login failed', err.error_description || err.message || String(err));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Framez — Login</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" keyboardType="email-address" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
      <Button title="Login" onPress={handle} />
      <Text style={styles.link} onPress={() => navigation.navigate('Signup')}>Create account</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16, justifyContent:'center' },
  input:{ borderWidth:1, borderRadius:8, padding:12, marginVertical:8 },
  title:{ fontSize:20, fontWeight:'700', marginBottom:12, textAlign:'center' },
  link:{ marginTop:12, color:'#2563eb', textAlign:'center' }
});
