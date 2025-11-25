import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { api, setAuthToken } from '../api/client';

export const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const onSubmit = async () => {
    const { data } = await api.post('/auth/login', { email, password });
    setAuthToken(data.token);
    navigation.replace('Dashboard');
  };
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 8 }}>Welcome to HealthSync Coach</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" style={{ borderWidth: 1, marginBottom: 8 }} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={{ borderWidth: 1, marginBottom: 8 }} />
      <Button title="Log in" onPress={onSubmit} />
    </View>
  );
};
