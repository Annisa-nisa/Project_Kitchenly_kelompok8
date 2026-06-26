import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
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

export default function AddRecipeScreen({ navigation }) {
  const { addRecipe } = useContext(RecipeContext);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(PRESET_IMAGES[0]); // Default to first preset

  const saveRecipe = () => {
    if (!name || !category || !ingredients || !steps) {
      Alert.alert('Error', 'Semua kolom resep wajib diisi!');
      return;
    }

    const finalImage = imageUrl ? imageUrl : (selectedPreset ? selectedPreset.source : PRESET_IMAGES[0].source);

    const newRecipe = {
      id: Date.now().toString(),
      name,
      category,
      ingredients,
      steps,
      likes: '0 Like',
      image: finalImage,
    };

    addRecipe(newRecipe);

    Alert.alert('Berhasil', 'Resep berhasil ditambahkan!');

    setName('');
    setCategory('');
    setIngredients('');
    setSteps('');
    setImageUrl('');
    setSelectedPreset(PRESET_IMAGES[0]);

    navigation.navigate('Home');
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
        Tambah Resep
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nama Makanan"
        placeholderTextColor="#D8B17D"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Kategori"
        placeholderTextColor="#D8B17D"
        value={category}
        onChangeText={setCategory}
      />

      <TextInput
        style={[styles.input, styles.multilineInput]}
        placeholder="Bahan-bahan"
        placeholderTextColor="#D8B17D"
        multiline
        value={ingredients}
        onChangeText={setIngredients}
      />

      <TextInput
        style={[styles.input, styles.multilineInput]}
        placeholder="Langkah Memasak"
        placeholderTextColor="#D8B17D"
        multiline
        value={steps}
        onChangeText={setSteps}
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
      <Text style={styles.label}>Atau Masukkan Link / URL Foto</Text>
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
        onPress={saveRecipe}
      >
        <Text style={styles.buttonText}>
          Simpan Resep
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
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D8B17D',
    borderRadius: 15,
    padding: 15,
    color: '#fff',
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
