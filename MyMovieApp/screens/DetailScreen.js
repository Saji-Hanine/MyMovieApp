import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_KEY = '96e5ecf2a66993fa9d008f25249ef6ed';
const FAVORITES_KEY = '@fav_movies_v1';

async function getFavoritesMap() {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed;
  } catch {
    return {};
  }
}

async function toggleFavoriteMovie(movie) {
  try {
    const map = await getFavoritesMap();
    const id = String(movie.id);
    if (map[id]) {
      delete map[id];
    } else {
      map[id] = movie;
    }
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(map));
    return !!map[id];
  } catch {
    return false;
  }
}

async function isMovieFavorite(id) {
  try {
    const map = await getFavoritesMap();
    return !!map[String(id)];
  } catch {
    return false;
  }
}

export default function DetailScreen({ route }) {
  const { movieId } = route.params;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=fr-FR`)
      .then(res => res.json())
      .then(async data => {
        setMovie(data);
        setLoading(false);
        const fav = await isMovieFavorite(movieId);
        setIsFav(fav);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  }, [movieId]);

  const onToggleFav = async () => {
    if (!movie) return;
    const result = await toggleFavoriteMovie({
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date
    });
    setIsFav(result);
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View style={styles.loader}>
        <Text>Une erreur s'est produite. Veuillez réessayer.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image 
        source={{ uri: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Image' }} 
        style={styles.poster} 
      />
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.date}>Date de sortie: {movie.release_date}</Text>
      <TouchableOpacity style={[styles.favButton, isFav ? styles.favOn : styles.favOff]} onPress={onToggleFav}>
        <Text style={styles.favText}>{isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}</Text>
      </TouchableOpacity>
      <Text style={styles.overview}>{movie.overview || 'Pas de synopsis disponible.'}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 15
  },
  poster: {
    width: 300,
    height: 450,
    borderRadius: 10,
    marginBottom: 15
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center'
  },
  date: {
    fontSize: 16,
    marginBottom: 15
  },
  overview: {
    fontSize: 16,
    textAlign: 'justify',
    marginTop: 15
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  favButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8
  },
  favOn: {
    backgroundColor: '#ff6666'
  },
  favOff: {
    backgroundColor: '#4caf50'
  },
  favText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});