// app/(drawer)/(tabs)/cours/[id].jsx
import { View, Text, Pressable, StyleSheet } from 'react-native';
import React from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router'; 

export default function CourseDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); 

  const courses = {
    '1': { name: 'Mathématiques', description: 'Cours de math avancé.' },
    '2': { name: 'Physique', description: 'Cours de physique générale.' },
  };

  const course = courses[id];

  if (!course) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Cours non trouvé</Text>
        <Pressable onPress={() => router.back()} style={styles.button}>
          <Text style={styles.buttonText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{course.name}</Text>
      <Text style={styles.description}>{course.description}</Text>
      <Pressable onPress={() => router.back()} style={styles.button}>
        <Text style={styles.buttonText}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
  description: { fontSize: 18, marginBottom: 20 },
  button: { padding: 12, backgroundColor: '#007bff', borderRadius: 6, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
