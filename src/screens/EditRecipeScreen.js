import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import { RecipeContext } from '../context/RecipeContext';

const PRESET_IMAGES = [
  { id: '1', name: 'Nasi Goreng', source: require('../../assets/images/nasigoreng.jpg') },
  { id: '2', name: 'Mie Goreng', source: require('../../assets/images/miegoreng.jpg') },
  { id: '3', name: 'Ayam Bakar', source: require('../../assets/images/ayambakar.jpg') },
  { id: '4', name: 'Nasi Kebuli', source: require('../../assets/images/nasikebuli.jpg') },
  { id: '5', name: 'Timpan', source: require('../../assets/images/timpan.jpg') },
  { id: '6', name: 'Ikan Bakar', source: require('../../assets/images/ikan bakar.jpg') },
];

export default function EditRecipeScreen({
  route,
  navigation,
}) {
  const { recipe } = route.params;
  const { updateRecipe } = useContext(RecipeContext);

  const [name, setName] = useState(recipe.name);
  const [category, setCategory] = useState(recipe.category || '');
  const [ingredients, setIngredients] = useState(recipe.ingredients || '');
  const [steps, setSteps] = useState(recipe.steps || '');

  // Detect whether the current image is a preset or a custom URL
  const initialUrl = typeof recipe.image === 'string' ? recipe.image : '';
  const initialPreset = typeof recipe.image !== 'string'
    ? PRESET_IMAGES.find(p => p.source === recipe.image) || null
    : null;

  const [imageUrl, setImageUrl] = useState(initialUrl);
  const [selectedPreset, setSelectedPreset] = useState(initialPreset);

  const saveChanges = () => {
    if (!name || !category || !ingredients || !steps) {
      Alert.alert('Error', 'Semua kolom resep wajib diisi!');
      return;
    }

    const finalImage = imageUrl ? imageUrl : (selectedPreset ? selectedPreset.source : recipe.image);

    const updatedRecipe = {
      ...recipe,
      name,
      category,
      ingredients,
      steps,
      image: finalImage,
    };

    updateRecipe(updatedRecipe);

    Alert.alert(
      'Berhasil',
      'Perubahan resep berhasil disimpan'
    );

    navigation.goBack();
  };

  const getImageForPreview = () => {
    if (imageUrl) {
      return { uri: imageUrl };
    }
    return selectedPreset ? selectedPreset.source : null;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>
        Edit Resep
      </Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Nama Resep"
        placeholderTextColor="#D8B17D"
      />

      <TextInput
        style={styles.input}
        value={category}
        onChangeText={setCategory}
        placeholder="Kategori"
        placeholderTextColor="#D8B17D"
      />

      <TextInput
        style={[styles.input, styles.multilineInput]}
        value={ingredients}
        onChangeText={setIngredients}
        placeholder="Bahan-bahan"
        placeholderTextColor="#D8B17D"
        multiline
      />

      <TextInput
        style={[styles.input, styles.multilineInput]}
        value={steps}
        onChangeText={setSteps}
        placeholder="Langkah Memasak"
        placeholderTextColor="#D8B17D"
        multiline
      />

      {/* Preset Image Selector */}
      <Text style={styles.label}>Pilih Foto Makanan (Preset)</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presetContainer}>
        {PRESET_IMAGES.map((preset) => {
          const isSelected = !imageUrl && selectedPreset?.id === preset.id;
          return (
            <TouchableOpacity
              key={preset.id}
              style={[styles.presetCard, isSelected && styles.presetCardActive]}
              onPress={() => {
                setImageUrl('');
                setSelectedPreset(preset);
              }}
            >
              <Image source={preset.source} style={styles.presetImage} />
              <Text style={[styles.presetText, isSelected && styles.presetTextActive]}>
                {preset.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Custom URL Input */}
      <Text style={styles.label}>Atau Masukkan Link / URL Foto baru</Text>
      <TextInput
        style={styles.input}
        placeholder="https://example.com/food-image.jpg"
        placeholderTextColor="#D8B17D"
        value={imageUrl}
        onChangeText={(text) => {
          setImageUrl(text);
          if (text) {
            setSelectedPreset(null);
          } else {
            setSelectedPreset(PRESET_IMAGES[0]);
          }
        }}
      />

      {/* Live Preview Area */}
      {getImageForPreview() && (
        <View style={styles.previewContainer}>
          <Text style={styles.label}>Preview Foto Makanan</Text>
          <Image source={getImageForPreview()} style={styles.previewImage} resizeMode="cover" />
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={saveChanges}
      >
        <Text style={styles.buttonText}>
          Simpan Perubahan
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A1F00',
  },

  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D8B17D',
    borderRadius: 15,
    padding: 15,
    color: '#FFFFFF',
    marginBottom: 15,
  },

  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
  },

  label: {
    color: '#F5D7A1',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 5,
  },

  presetContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  presetCard: {
    alignItems: 'center',
    marginRight: 12,
    padding: 6,
    borderRadius: 15,
    backgroundColor: '#7A3E12',
    borderWidth: 2,
    borderColor: 'transparent',
    width: 90,
  },

  presetCardActive: {
    borderColor: '#F5B942',
    backgroundColor: '#9E5A24',
  },

  presetImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginBottom: 5,
  },

  presetText: {
    color: '#F5D7A1',
    fontSize: 11,
    textAlign: 'center',
  },

  presetTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  previewContainer: {
    marginBottom: 20,
    alignItems: 'stretch',
  },

  previewImage: {
    width: '100%',
    height: 180,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: '#D8B17D',
    marginTop: 5,
  },

  button: {
    backgroundColor: '#F5B942',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#4A1F00',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
