import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil Kitchenly</Text>

      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>K</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Kitchenly</Text>
          <Text style={styles.profileSubtitle}>Aplikasi resep masakan</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tentang Aplikasi</Text>
        <Text style={styles.cardText}>Kitchenly membantu kamu menyimpan, melihat, dan mengedit resep masakan favorit.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informasi</Text>
        <Text style={styles.cardText}>Versi: 1.0</Text>
        <Text style={styles.cardText}>Dibuat dengan React Native</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Kontak</Text>
        <Text style={styles.cardText}>Email: support@kitchenly.app</Text>
        <Text style={styles.cardText}>Website: kitchenly.app</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A1F00',
    padding: 20,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#F5B942',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  avatarText: {
    color: '#4A1F00',
    fontSize: 32,
    fontWeight: '900',
  },

  profileInfo: {
    flex: 1,
  },

  profileName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  profileSubtitle: {
    color: '#F5D7A1',
    fontSize: 16,
  },

  card: {
    backgroundColor: '#593000',
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,
  },

  cardTitle: {
    color: '#F5B942',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },

  cardText: {
    color: '#F5D7A1',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
});
