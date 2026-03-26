import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>MyMovieApp</Text>

      <View style={styles.card}>
        <Text style={styles.description}>
          MyMovieApp c'est une application de démonstration utilisant l'API de
          <Text style={styles.highlight}> "The Movie Database" </Text>.
        </Text>

        <Text style={styles.sectionTitle}>Fonctionnalités principales :</Text>

        <View style={styles.list}>
          <Text style={styles.bullet}>• Parcourir les films populaires</Text>
          <Text style={styles.bullet}>• Rechercher des films</Text>
          <Text style={styles.bullet}>• Voir les détails d’un film</Text>
          <Text style={styles.bullet}>• Sauvegarder des favoris localement</Text>
        </View>

        <Text style={styles.note}>
          Clé API utilisée : 96e5ecf2a66993fa9d008f25249ef6ed
        </Text>
      </View>

      <Text style={styles.footer}>Développé par Saji en React Native
      </Text>
      <Text style={styles.dedication}>Dédicace à EDP</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#f5f7fa',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4, // Android shadow
  },
  description: {
    fontSize: 16,
    color: '#34495e',
    marginBottom: 16,
    lineHeight: 22,
  },
  highlight: {
    fontWeight: 'bold',
    color: '#e67e22',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  list: {
    marginLeft: 10,
    marginBottom: 20,
  },
  bullet: {
    fontSize: 16,
    color: '#555',
    marginBottom: 6,
  },
  note: {
    fontSize: 13,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  footer: {
    marginTop: 20,
    fontSize: 14,
    color: '#95a5a6',
  },
});