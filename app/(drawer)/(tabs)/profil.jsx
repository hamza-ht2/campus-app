import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

export default function Profil() {
  // You can fetch user info from state/context if needed
  const user = {
    pseudo: 'az123psd',
    email: 'user@example.com',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil</Text>
      <Text style={styles.label}>Pseudo:</Text>
      <Text style={styles.info}>{user.pseudo}</Text>
      <Text style={styles.label}>Email:</Text>
      <Text style={styles.info}>{user.email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
  },
  info: {
    fontSize: 16,
    marginBottom: 5,
  },
});
