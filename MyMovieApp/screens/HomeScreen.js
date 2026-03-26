import React, { useEffect, useState, useRef } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ActivityIndicator, TouchableOpacity, TextInput, Dimensions } from 'react-native';

const API_KEY = '96e5ecf2a66993fa9d008f25249ef6ed';
const POPULAR_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=fr-FR`;
const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width / 2) - 20;

export default function HomeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  const debounceRef = useRef(null);

  const fetchPopularMovies = () => {
    setLoading(true);
    setError(false);
    fetch(POPULAR_URL)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results || []);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setError(true);
      });
  };

  const searchMovies = (text) => {
    setQuery(text);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (text.length < 3) {
        fetchPopularMovies();
        return;
      }
      setLoading(true);
      setError(false);
      fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(text)}&language=fr-FR`)
        .then(res => res.json())
        .then(data => {
          setMovies(data.results || []);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
          setError(true);
        });
    }, 500);
  };

  useEffect(() => {
    fetchPopularMovies();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text>Une erreur s'est produite. Veuillez réessayer.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        style={styles.input}
        placeholder="Rechercher un film..."
        value={query}
        onChangeText={searchMovies}
      />
      <FlatList
        data={movies}
        keyExtractor={item => item.id.toString()}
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
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 45,
    margin: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    fontSize: 16
  },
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