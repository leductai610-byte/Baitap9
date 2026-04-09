import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { AuthContext } from '../contexts';

export default function ProfileScreen() {
  const { setIsLoggedIn } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 MÀN HÌNH PROFILE</Text>
      <Button title="Sign Out (Đăng xuất)" color="red" onPress={() => setIsLoggedIn(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff0f5' },
  title: { fontSize: 24, marginBottom: 20, fontWeight: 'bold' }
});