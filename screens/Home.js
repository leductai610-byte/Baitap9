import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 MÀN HÌNH HOME</Text>
      <Text>Bạn đã đăng nhập thành công!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#e6f7ff' },
  title: { fontSize: 24, marginBottom: 20, fontWeight: 'bold' }
});