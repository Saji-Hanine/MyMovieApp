import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ActivityIndicator, TouchableOpacity, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@fav_movies_v1';
const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width / 2) - 20;

async function loadFavoritesMap() {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default function FavoritesScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    setLoading(true);
    const map = await loadFavoritesMap();
    const arr = Object.values(map || {});
    setMovies(arr);
    setLoading(false);
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', () => {
      fetchFavorites();
    });
    fetchFavorites();
    return unsub;
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (!movies.length) {
    return (
      <View style={styles.loader}>
        <Text>Ta pas de favoris l'bon vieux. Va en chercher et reviens ici !</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={movies}
      keyExtractor={item => String(item.id)}
      numColumns={2}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.movieItem} onPress={() => navigation.navigate('Detail', { movieId: item.id })}>
          <Image
            source={{ uri: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Image' }} 
            style={styles.poster}
          />
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 10
  },
  movieItem: {
    margin: 5,
    alignItems: 'center',
    width: ITEM_WIDTH
  },
  poster: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH * 1.5,
    borderRadius: 10
  },
  title: {
    marginTop: 5,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});