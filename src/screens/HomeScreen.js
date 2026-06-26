import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { RecipeContext } from '../context/RecipeContext';

export default function HomeScreen({ navigation }) {
  const { recipes } = useContext(RecipeContext);
  const [search, setSearch] = useState('');

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('DetailRecipe', {
          recipe: item,
        })
      }
    >
      <Image
        source={typeof item.image === 'string' ? { uri: item.image } : item.image}
        style={styles.foodImage}
      />

      <View style={styles.cardContent}>
        <Text style={styles.foodName}>
          {item.name}
        </Text>

        <Text style={styles.category}>
          {item.category}
        </Text>

        <Text style={styles.likes}>
          ❤️ {item.likes}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>
        Welcome to
      </Text>

      <Text style={styles.title}>
        Kitchenly 🍳
      </Text>

      <TextInput
        placeholder="Cari resep..."
        placeholderTextColor="#D8B17D"
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('Tambah Resep')}
      >
        <Text style={styles.addButtonText}>
          Tambah Resep
        </Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>
        Resep Populer
      </Text>

      <FlatList
        data={filteredRecipes}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A1F00',
    padding: 20,
  },

  welcome: {
    color: '#F5D7A1',
    fontSize: 18,
    marginTop: 20,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  search: {
    borderWidth: 1,
    borderColor: '#D8B17D',
    borderRadius: 15,
    color: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
  },

  addButton: {
    backgroundColor: '#F5B942',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
  },

  addButtonText: {
    color: '#4A1F00',
    fontWeight: 'bold',
    fontSize: 16,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#7A3E12',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    elevation: 5,
  },

  foodImage: {
    width: 90,
    height: 90,
    borderRadius: 15,
  },

  cardContent: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 15,
  },

  foodName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  category: {
    color: '#F5B942',
    fontSize: 14,
    marginTop: 5,
  },

  likes: {
    color: '#F5D7A1',
    marginTop: 5,
  },
});
