import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { AuthContext } from '../contexts';

export default function SignInScreen() {
  const { setIsLoggedIn } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MÀN HÌNH ĐĂNG NHẬP</Text>
      <Button title="Click để Sign In" onPress={() => setIsLoggedIn(true)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 20, fontWeight: 'bold' }
});