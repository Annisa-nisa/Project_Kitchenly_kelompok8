import React from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
} from 'react-native';

export default function DetailRecipeScreen({
  route,
  navigation,
}) {
  const { recipe } = route.params;

  const handleDelete = () => {
    Alert.alert(
      'Hapus Resep',
      'Yakin ingin menghapus resep ini?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={true}
    >
      {recipe.image && (
        <Image
          source={typeof recipe.image === 'string' ? { uri: recipe.image } : recipe.image}
          style={styles.recipeImage}
          resizeMode="cover"
        />
      )}

      <Text style={styles.title}>
        {recipe.name}
      </Text>

      <Text style={styles.likes}>
        ❤️ {recipe.likes}
      </Text>

      <Text style={styles.section}>
        Kategori
      </Text>

      <Text style={styles.content}>
        {recipe.category}
      </Text>

      <Text style={styles.section}>
        Bahan-bahan
      </Text>

      <Text style={styles.content}>
        {recipe.ingredients}
      </Text>

      <Text style={styles.section}>
        Langkah Memasak
      </Text>

      <Text style={styles.content}>
        {recipe.steps}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('EditRecipe', {
            recipe,
            onSave: route.params?.onSave,
          })
        }
      >
        <Text style={styles.buttonText}>
          Edit Resep
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.deleteButton]}
        onPress={handleDelete}
      >
        <Text style={styles.buttonText}>
          Hapus Resep
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#4A1F00',
  },

  contentContainer: {
    padding: 20,
    flexGrow: 1,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },

  likes: {
    color: '#F5D7A1',
    marginTop: 10,
    marginBottom: 20,
  },

  section: {
    color: '#F5B942',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
  },

  content: {
    color: '#FFFFFF',
    marginTop: 8,
    lineHeight: 24,
  },

  recipeImage: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#F5B942',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
  },

  deleteButton: {
    backgroundColor: '#D9534F',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
