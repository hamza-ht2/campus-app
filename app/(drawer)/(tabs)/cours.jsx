// app/(drawer)/(tabs)/cours.jsx
import { View, Text, Pressable, StyleSheet, FlatList } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

export default function Cours() {
  const router = useRouter();

  const courses = [
    { id: '1', name: 'Mathématiques' },
    { id: '2', name: 'Physique' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cours</Text>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/cours/${item.id}`)} style={styles.item}>
            <Text>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 10 },
  item: { padding: 12, backgroundColor: '#eee', marginBottom: 10, borderRadius: 6 },
});
