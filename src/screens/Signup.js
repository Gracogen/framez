// src/screens/Signup.js
import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert, StyleSheet } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function Signup({ navigation }) {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handle = async () => {
    if (!name || !email || !password) { Alert.alert('Validation', 'All fields required'); return; }
    try {
      await signUp({ email, password, full_name: name });
      Alert.alert('Success', 'Account created – you may need to confirm email (if enabled).');
      navigation.replace('Login');
    } catch (err) {
      console.warn('signup error', err);
      Alert.alert('Signup failed', err.error_description || err.message || String(err));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <TextInput placeholder="Full name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" keyboardType="email-address" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
      <Button title="Sign up" onPress={handle} />
      <Text style={styles.link} onPress={() => navigation.navigate('Login')}>Have an account? Log in</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16, justifyContent:'center' },
  input:{ borderWidth:1, borderRadius:8, padding:12, marginVertical:8 },
  link:{ marginTop:12, color:'#2563eb', textAlign:'center' },
  title:{ fontSize:22, marginBottom:12, textAlign:'center', fontWeight:'700' }
});
